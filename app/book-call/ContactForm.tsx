"use client";

import { useState } from "react";
import { adSpendOptions } from "../lib/adSpend";
import { track } from "../lib/track";
import { site } from "../site";

const field = "w-full min-w-0 border border-black/40 bg-white px-4 text-[16px] text-black outline-none placeholder:text-[#757575] focus:border-black focus:bg-[#f5f7f9]";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

export default function ContactForm() {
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
      website: String(f.get("website") ?? "").trim(),
      adSpend: String(f.get("adSpend") ?? ""),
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
        const body = `${payload.message}\n\n—\n${payload.name}\n${payload.email}\nWebsite: ${payload.website || "not given"}\nMonthly ad spend: ${payload.adSpend}`;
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
    <form onSubmit={onSubmit} aria-label="Send us a message" className="relative flex min-w-0 flex-col gap-5 overflow-hidden bg-white p-5 !shadow-none sm:p-8">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <label className="flex flex-col gap-2 text-[14px]">
        Your name
        <input name="name" required autoComplete="name" className={`${field} h-[52px] font-normal`} />
      </label>
      <label className="flex flex-col gap-2 text-[14px]">
        Work email
        <input name="email" type="email" required autoComplete="email" className={`${field} h-[52px] font-normal`} />
      </label>
      <label className="flex flex-col gap-2 text-[14px]">
        Website (optional)
        <input name="website" autoComplete="url" placeholder="yourbrand.com" className={`${field} h-[52px] font-normal`} />
      </label>
      <label className="flex flex-col gap-2 text-[14px]">
        Monthly ad spend
        <select name="adSpend" required defaultValue="" className={`${field} h-[52px] rounded-none font-normal`}>
          <option value="" disabled>
            Choose a range
          </option>
          {adSpendOptions.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-2 text-[14px]">
        How can we help?
        <textarea name="message" required rows={5} className={`${field} resize-y py-3 font-normal`} placeholder="Tell us a little about your brand or what you’re planning." />
      </label>
      <button type="submit" disabled={status === "sending"} className="w-full bg-[#fd7140] px-6 py-4 text-[16px] text-black transition-opacity hover:opacity-85 disabled:opacity-70">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "sent" && (
        <p role="status" className="text-center text-[14px] font-medium text-success-text">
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
        <p className="text-center text-[13px] text-muted">We only use your details to reply to you.</p>
      )}
    </form>
  );
}
