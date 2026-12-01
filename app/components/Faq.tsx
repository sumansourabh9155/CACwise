"use client";

import { useState } from "react";
import { MinusIcon, PlusIcon } from "./icons";
import { Eyebrow, container } from "./ui";

const items = [
  { q: "Who owns the ad accounts?", a: "You do. We work inside your own Meta Business Manager, Google Ads, GA4 and your store or CRM, and you pay ad spend directly to the platforms." },
  { q: "How fast will we see results?", a: "Tracking is fixed in week two and new creative goes live every week. Most brands see the first clear signals within the first month, with the real gains compounding through months two and three." },
  { q: "Do you guarantee ROAS?", a: "No. We haven’t seen your data yet, and anyone who guarantees ROAS up front is guessing. We agree a break-even CAC after the audit and work to keep new-customer CAC under it." },
  { q: "How much does it cost?", a: "This month, three brands take our work at no management fee for the first 90 days. After that, a monthly fee scoped to your ad spend and creative volume, always in writing before you commit." },
  { q: "Who makes the ad creatives?", a: "Our in-house team: statics, UGC and creator videos, with the founder reviewing every concept before it goes live." },
  { q: "How do you report?", a: "A 3-minute video or WhatsApp note every Friday, plus a monthly strategy call." },
  { q: "How is CACwise different from a freelancer or an in-house hire?", a: "You get a whole team (strategy, creative, tracking and landing pages) led by the founder, for less than a single senior hire, with no long lock-in." },
  { q: "What if CAC goes up?", a: "We tell you straight away, show you which leak is responsible, and change the plan. You can leave any month after the first three." },
  { q: "Do you work with brands under $2,000 a month in ad spend?", a: "Not yet. Below $2,000 a month there isn’t enough data to test properly. Take the free audit and we’ll tell you what to fix on your own first." },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className={`${container} flex flex-col gap-10 pt-[88px] md:pt-[128px] lg:flex-row lg:gap-[39px]`}>
      <div className="flex shrink-0 flex-col gap-[13.6px] lg:w-[389px] lg:pt-[4.5px]">
        <Eyebrow>FAQ</Eyebrow>
        <h2 className="h2">Straight answers before you book</h2>
      </div>
      <div className="flex w-full flex-col gap-[10px] lg:w-[693px] lg:max-w-full">
        {items.map((it, i) => {
          const isOpen = open === i;
          return (
            <div
              key={it.q}
              className="rounded-[16px] border border-[rgba(18,18,18,0.04)] bg-white transition-transform duration-200 hover:-translate-y-0.5 shadow-[0_18px_22px_-12px_rgba(32,28,24,0.2),0_2px_2px_rgba(32,28,24,0.04)]"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-[23px] py-[20px] text-left text-[17px] font-medium leading-[20px] text-ink"
              >
                {it.q}
                <span className={`shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>{isOpen ? <MinusIcon size={20} /> : <PlusIcon size={20} />}</span>
              </button>
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <div className="overflow-hidden">
                  <p className="px-[23px] pb-[23px] text-[16px] leading-[25.6px] text-body">{it.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
