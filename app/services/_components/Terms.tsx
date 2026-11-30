import { container } from "../../components/ui";

const terms = [
  "A monthly fee, scoped to your ad spend and creative volume, in writing after your audit call.",
  "At least 12 new creatives a month. If month one’s aren’t live within 30 days, month one is free.",
  "A 3-month minimum to test properly, then month to month.",
  "Ad spend is paid by you directly to Meta and Google.",
  "You own every ad account, pixel and creative.",
];
const weekly = ["Monday account review", "New creative live mid-week", "A 3-minute Friday update", "Monthly strategy call"];

export default function Terms() {
  return (
    <section className={`${container} pt-[72px] md:pt-[112px]`}>
      <div className="flex flex-col items-stretch gap-4 lg:flex-row lg:items-stretch">
        <div className="flex flex-col gap-[16px] rounded-[24px] bg-navy p-7 sm:p-10 lg:w-[55.4%] lg:shrink-0">
          <p className="text-[15px] font-semibold text-[#ff9a6b]">How we work together</p>
          <h2 className="font-display text-[34px] font-extrabold leading-[1.06] tracking-[-1.1px] text-white md:text-[44px] md:leading-[46.6px] md:tracking-[-1.3px] [text-wrap:balance]">
            Simple terms, no lock‑ins
          </h2>
          <ul className="flex flex-col gap-[16px]">
            {terms.map((t) => (
              <li key={t} className="flex items-start gap-3 text-[16px] leading-[25.6px] text-[#e6edf3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/services/term-check.svg" alt="" className="mt-[2px] size-[20px] shrink-0" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-[14px] rounded-[28px] border border-line bg-white p-7 sm:p-[41px] lg:flex-1 lg:justify-center">
          <span className="flex size-[46px] items-center justify-center rounded-[12px] bg-peach-50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/services/clock.svg" alt="" className="size-[22px]" />
          </span>
          <h3 className="font-display text-[24px] font-bold tracking-[-0.4px] text-ink">What you get every week</h3>
          <ul className="flex flex-col gap-[9.5px]">
            {weekly.map((w) => (
              <li key={w} className="flex items-center gap-[10px] text-[15px] leading-[22.5px] text-ink">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/services/check.svg" alt="" className="size-[18px] shrink-0" />
                {w}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
