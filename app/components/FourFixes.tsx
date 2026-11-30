"use client";

import { useRef, useState } from "react";
import { AuditButton, SectionHead, container } from "./ui";

type Tone = "win" | "test" | "paused";
const toneClass: Record<Tone, string> = {
  win: "bg-success-bg text-success-text",
  test: "bg-peach-50 text-brand",
  paused: "bg-sand text-[#4a463f]",
};

const fixes: {
  n: string;
  title: string;
  body: string;
  panel: { title: string; tag: string; rows: { name: string; tag: string; tone: Tone }[]; foot: string };
}[] = [
  {
    n: "01",
    title: "Every sale counted",
    body: "Pixel, Conversions API and Enhanced Conversions set up and deduplicated, so Meta and Google learn from real orders.",
    panel: {
      title: "Tracking health",
      tag: "Week 2",
      rows: [
        { name: "Meta Pixel + Conversions API", tag: "Live", tone: "win" },
        { name: "Google Enhanced Conversions", tag: "Live", tone: "win" },
        { name: "Purchase deduplication", tag: "Fixed", tone: "win" },
        { name: "UTM naming rules", tag: "Live", tone: "win" },
      ],
      foot: "Orders reaching Meta: 6 of 6",
    },
  },
  {
    n: "02",
    title: "Fresh ads every week",
    body: "New statics, UGC and creator videos every week, each one a distinct idea.",
    panel: {
      title: "This week’s creative sprint",
      tag: "Every week",
      rows: [
        { name: "UGC · founder story", tag: "Winner", tone: "win" },
        { name: "Static · before / after", tag: "Testing", tone: "test" },
        { name: "Creator video · unboxing", tag: "Testing", tone: "test" },
        { name: "Static · offer bundle", tag: "Paused", tone: "paused" },
      ],
      foot: "12–15 new creatives a month",
    },
  },
  {
    n: "03",
    title: "Budget that can scale",
    body: "A few broad campaigns instead of dozens of small ad sets, so winning ads can take more spend.",
    panel: {
      title: "Account structure",
      tag: "Consolidated",
      rows: [
        { name: "Prospecting · broad", tag: "Scaling", tone: "win" },
        { name: "Advantage+ campaigns", tag: "Scaling", tone: "win" },
        { name: "Google Search · brand + category", tag: "Steady", tone: "paused" },
        { name: "Retargeting · 30 days", tag: "Steady", tone: "paused" },
      ],
      foot: "11 ad sets merged into 4 campaigns",
    },
  },
  {
    n: "04",
    title: "More orders per click",
    body: "Faster pages and A/B tested offers, so the clicks you pay for turn into orders.",
    panel: {
      title: "Conversion tests",
      tag: "CRO",
      rows: [
        { name: "Hero headline test", tag: "Running", tone: "test" },
        { name: "Offer landing page", tag: "Running", tone: "test" },
        { name: "Mobile page speed fix", tag: "Shipped", tone: "win" },
        { name: "Checkout trust badges", tag: "Queued", tone: "paused" },
      ],
      foot: "Page load target: under 3 seconds",
    },
  },
];

export default function FourFixes() {
  const [active, setActive] = useState(1);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: React.KeyboardEvent, i: number) {
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? (i + 1) % fixes.length
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? (i - 1 + fixes.length) % fixes.length
          : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  }

  const panel = fixes[active].panel;

  return (
    <section className={`${container} flex flex-col gap-[40px] pt-[88px] md:pt-[132px]`}>
      <SectionHead
        align="left"
        eyebrow="What changes in your account"
        title="Four fixes, run every week"
        lead="Each one closes a leak from above. Together, they keep results from stalling after month two."
      />
      <div className="card-shadow overflow-hidden rounded-[28px] border border-[rgba(18,18,18,0.04)] bg-white lg:grid lg:grid-cols-[minmax(0,493px)_1fr]">
        <div role="tablist" aria-orientation="vertical" className="flex flex-col gap-2 p-4 lg:py-px lg:pl-[21px] lg:pr-0">
          {fixes.map((f, i) => {
            const on = i === active;
            return (
              <button
                key={f.n}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                role="tab"
                id={`fix-tab-${i}`}
                aria-selected={on}
                aria-controls="fix-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={`group flex gap-[15.5px] rounded-[16px] border px-5 py-[19px] text-left outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-brand/60 ${
                  on
                    ? "border-[#f3c9b5] bg-[#fbf6f1]"
                    : "border-white bg-white hover:border-line hover:bg-[#fcfbf8]"
                }`}
              >
                <span
                  className={`flex h-[38px] min-w-[34px] shrink-0 items-center justify-center rounded-[10px] px-2 font-display text-[15px] font-bold transition-colors duration-300 ${
                    on ? "bg-brand text-white" : "bg-sand text-ink group-hover:bg-peach-50 group-hover:text-brand"
                  }`}
                >
                  {f.n}
                </span>
                <span className="flex flex-col gap-[4.2px]">
                  <span className="font-display text-[20px] font-bold leading-[26px] tracking-[-0.3px] text-ink">{f.title}</span>
                  <span className="max-w-[378px] text-[15px] leading-[22.5px] text-body">{f.body}</span>
                </span>
              </button>
            );
          })}
        </div>
        <div
          role="tabpanel"
          id="fix-panel"
          aria-labelledby={`fix-tab-${active}`}
          className="relative flex items-center justify-center overflow-hidden px-6 py-12 lg:px-[71px] lg:py-[116px]"
          style={{
            backgroundColor: "#f4f3ef",
            backgroundImage:
              "radial-gradient(ellipse 234px 228px at 100% 0%, rgba(255,77,0,0.12), rgba(255,77,0,0)), radial-gradient(ellipse 255px 228px at 0% 100%, rgba(212,231,233,0.9), rgba(212,231,233,0))",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/grid.svg" alt="" className="absolute inset-0 size-full object-cover" />
          <div key={active} className="panel-in relative w-full max-w-[464px] rounded-[18px] bg-white p-[22px] shadow-[0_24px_30px_-8px_rgba(23,23,23,0.16)]">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[15px] font-semibold text-ink">{panel.title}</p>
              <span className="whitespace-nowrap rounded-[11.5px] bg-peach-50 px-[9px] py-1 text-[12px] font-semibold text-brand">
                {panel.tag}
              </span>
            </div>
            <ul className="mt-3 flex flex-col gap-3">
              {panel.rows.map((r, i) => (
                <li
                  key={r.name}
                  style={{ animationDelay: `${80 + i * 60}ms` }}
                  className="row-in flex h-[49px] items-center justify-between gap-3 rounded-[12px] border border-[#f0ede7] px-[15px] text-[14px] text-ink transition-colors hover:border-[#e2ded6] hover:bg-[#fcfbf8]"
                >
                  {r.name}
                  <span className={`shrink-0 rounded-[11.5px] px-[9px] py-1 text-[12px] font-semibold ${toneClass[r.tone]}`}>{r.tag}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[12.5px] text-subtle">{panel.foot}</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
        <p className="text-[18px] font-medium text-ink">Which of these leaks do you have?</p>
        <AuditButton className="px-[21px] py-4 text-[16px] leading-none" />
      </div>
    </section>
  );
}
