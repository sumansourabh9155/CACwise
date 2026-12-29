import { adSpendOptions } from "../../lib/adSpend";
import { site } from "../../site";

/**
 * Sends the contact form to your inbox through Resend (https://resend.com).
 * Set these in .env.local (and on your host):
 *   RESEND_API_KEY   your Resend API key
 *   CONTACT_TO       where messages go (defaults to the site email)
 *   CONTACT_FROM     a verified sender, e.g. "CACwise <hello@cacwise.com>"
 *   LEAD_WEBHOOK_URL optional: saves each message to a sheet as well
 * Without RESEND_API_KEY the route answers 503 and the form falls back to the visitor's email app.
 */

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

const clean = (v: unknown, max: number) =>
  String(v ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .trim()
    .slice(0, max);

/** What to do with a lead, from the monthly ad spend they chose. */
const nextStep = (spend?: string) =>
  spend === "Over $10,000" ? "Reply today" : spend === "$2,000 to $10,000" ? "Book audit call" : "Send guides and calculator";

/**
 * Adds the lead to your sheet (see docs/lead-sheet.md). Set LEAD_WEBHOOK_URL to turn it on.
 * Returns true only when the sheet confirms the row was saved.
 */
async function logLead(lead: Record<string, string>) {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return false;
  try {
    const res = await fetch(url, { method: "POST", body: JSON.stringify(lead), signal: AbortSignal.timeout(8000) });
    const saved = res.ok && (await res.json()).ok === true;
    if (!saved) console.error("[contact] Lead sheet did not confirm the row:", res.status);
    return saved;
  } catch (error) {
    console.error("[contact] Lead sheet unreachable:", error);
    return false;
  }
}

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (clean(data.company, 100)) return Response.json({ ok: true });

  const name = clean(data.name, 100);
  const email = clean(data.email, 200);
  const message = clean(data.message, 4000);
  // Optional here because the live form doesn't ask for these yet.
  const website = clean(data.website, 200).replace(/[\r\n]+/g, " ");
  const adSpend = adSpendOptions.find((o) => o === data.adSpend);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return Response.json({ error: "rate_limited" }, { status: 429 });

  // Saved first, so a lead isn't lost if the email fails.
  const logged = await logLead({
    source: "Contact form",
    name,
    email,
    website,
    adSpend: adSpend ?? "",
    nextStep: nextStep(adSpend),
    message,
  });

  const key = process.env.RESEND_API_KEY;
  if (!key) return logged ? Response.json({ ok: true }) : Response.json({ error: "not_configured" }, { status: 503 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? `CACwise <onboarding@resend.dev>`,
      to: [process.env.CONTACT_TO ?? site.email],
      reply_to: email,
      subject: `CACwise enquiry from ${name.replace(/[\r\n]+/g, " ")}${adSpend ? ` (${adSpend})` : ""}`,
      text: [message, "", "—", name, email, ...(website ? [`Website: ${website}`] : []), ...(adSpend ? [`Monthly ad spend: ${adSpend}`] : [])].join("\n"),
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend rejected the message:", res.status, await res.text().catch(() => ""));
    return logged ? Response.json({ ok: true }) : Response.json({ error: "send_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
