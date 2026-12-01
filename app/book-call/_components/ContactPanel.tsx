"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { track } from "../../lib/track";
import { site } from "../../site";

const sample = [
  { area: "Tracking", level: "High impact", tone: "hot", text: "Purchases are counted twice because Pixel and Conversions API aren’t deduplicated." },
  { area: "Creative", level: "High impact", tone: "hot", text: "Most live ads share one format, so Meta groups them and limits delivery." },
  { area: "Landing page", level: "Medium", tone: "mid", text: "The product page takes over 3 seconds to load on 4G." },
  { area: "Structure", level: "Medium", tone: "mid", text: "Budget is split across many small ad sets that never exit learning." },
];

function Deco({ src, size, rotate, className }: { src: string; size: number; rotate: number; className: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute ${className}`}
      style={{ width: size, height: size, transform: `rotate(${rotate}deg)` }}
    >
      <img src={src} alt="" className="size-full" />
    </div>
  );
}

const field =
  "w-full rounded-[12px] border border-[#ddd8cf] bg-canvas px-[15px] text-[16px] text-ink outline-none transition-shadow placeholder:text-[#757575] focus:border-brand focus:shadow-[0_0_0_3px_rgba(255,77,0,0.15)]";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

export default function ContactPanel() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const payload = {
      name: String(f.get("name") ?? "").trim(),
      email: String(f.get("email") ?? "").trim(),
      message: String(f.get("message") ?? "").trim(),
      company: String(f.get("company") ?? ""),
    };
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        form.reset();
        setStatus("sent");
        track("generate_lead", { method: "contact_form", lead_type: "message" });
        return;
      }
      if (res.status === 503) {
        // Email sending isn't set up yet: fall back to the visitor's email app.
        const subject = `CACwise enquiry from ${payload.name}`;
        const body = `${payload.message}\n\n—\n${payload.name}\n${payload.email}`;
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setStatus("mailto");
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="px-4 pb-[72px] pt-[72px] sm:px-6 md:pt-[112px] xl:px-[104px]">
      <div className="relative mx-auto max-w-[1232px] rounded-[28px] bg-gradient-to-b from-canvas via-[#d4e7e9] via-[38%] to-olive px-5 py-10 shadow-[0_18px_22px_-10px_rgba(32,28,24,0.2),0_2px_2px_rgba(32,28,24,0.04)] sm:px-10 sm:py-12 lg:rounded-[36px] lg:px-[56px] lg:py-[56px]">
        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[#808080] opacity-45 mix-blend-soft-light" />
        <Deco src="/img/thank-you/sphere.svg" size={104} rotate={0} className="-top-[40px] left-[calc(50%-40px)] hidden lg:block" />
        <Deco src="/img/thank-you/ring.svg" size={150} rotate={-16} className="-bottom-[30px] -left-[44px] hidden xl:block" />
        <Deco src="/img/thank-you/clover.svg" size={150} rotate={18} className="-bottom-[30px] -right-[40px] hidden xl:block" />

        <div className="relative grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-[47px]">
          <div className="flex flex-col gap-5">
            <h2 className="font-display text-[clamp(38px,6vw,58px)] font-extrabold leading-[1.02] tracking-[-0.045em] text-ink text-balance">
              Prefer to write to us?
            </h2>
            <p className="max-w-[486px] text-[17px] leading-[1.55] text-[#3a3733] md:text-[18px] md:leading-[27.9px]">
              Questions, a build you’re planning, or just not ready to book a call? Send a note and a real person
              replies within <b className="font-semibold text-ink">24 hours</b>.
            </p>

            <div className="mt-2 max-w-[486px] rounded-[18px] bg-white p-[18px] shadow-[0_12px_15px_rgba(23,23,23,0.08)]">
              <div className="flex items-center justify-between gap-3 pb-[10px]">
                <p className="text-[14px] font-semibold text-ink">What your audit looks like</p>
                <span className="rounded-[10.5px] bg-peach-50 px-[9px] py-[3px] text-[12px] font-semibold text-brand">Example</span>
              </div>
              {sample.map((s) => (
                <div key={s.area} className="border-t border-[#f0ede7] py-[11px]">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[12px] font-semibold text-subtle">{s.area}</p>
                    <span
                      className={`rounded-[9.5px] px-2 py-[2px] text-[12px] font-semibold ${
                        s.tone === "hot" ? "bg-peach-50 text-brand" : "bg-sand text-[#4a463f]"
                      }`}
                    >
                      {s.level}
                    </span>
                  </div>
                  <p className="mt-[3px] text-[14px] leading-[20.3px] text-ink">{s.text}</p>
                </div>
              ))}
              <p className="border-t border-[#f0ede7] pt-[11px] text-[14px] text-subtle">
                <b className="font-bold text-ink">+ 3 ad concepts</b> written for your product
              </p>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="glass relative flex flex-col gap-[18px] rounded-[28px] p-6 sm:p-[31px]"
            aria-label="Send us a message"
          >
            <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
            <label className="flex flex-col gap-[6px] text-[14px] font-medium text-ink">
              Your name
              <input name="name" required autoComplete="name" className={`${field} h-[48px]`} />
            </label>
            <label className="flex flex-col gap-[6px] text-[14px] font-medium text-ink">
              Work email
              <input name="email" type="email" required autoComplete="email" className={`${field} h-[48px]`} />
            </label>
            <label className="flex flex-col gap-[6px] text-[14px] font-medium text-ink">
              How can we help?
              <textarea name="message" required rows={5} className={`${field} resize-y py-[13px]`} placeholder="Tell us a little about your brand or what you’re planning." />
            </label>
            <div className="flex flex-col items-center gap-[12px] pt-1">
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-dark w-full rounded-[16px] py-[18px] text-[18px] leading-none disabled:opacity-70"
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
              {status === "sent" && (
                <p role="status" className="text-center text-[13.5px] font-medium text-success-text">
                  Thanks, message sent. We’ll reply within 24 hours.
                </p>
              )}
              {status === "mailto" && (
                <p role="status" className="text-center text-[13px] text-success-text">
                  Your email app should open with the message ready to send. Nothing opened? Write to{" "}
                  <a className="font-semibold underline" href={`mailto:${site.email}`}>{site.email}</a>.
                </p>
              )}
              {status === "error" && (
                <p role="alert" className="text-center text-[13px] text-[#a8361a]">
                  Something went wrong. Please try again or write to{" "}
                  <a className="font-semibold underline" href={`mailto:${site.email}`}>{site.email}</a>.
                </p>
              )}
              {(status === "idle" || status === "sending") && (
                <p className="text-center text-[12.5px] text-muted">We only use your details to reply to you.</p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
