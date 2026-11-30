/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { container } from "../../components/ui";

const items = [
  "View-only access to Meta Ads Manager (we send the steps)",
  "View-only access to Google Ads and GA4",
  "Your average order value and gross margin",
  "Never send passwords. We never need them.",
];

const rightBg = [
  "radial-gradient(ellipse 280px 185px at 100% 0%, rgba(255,77,0,0.12), rgba(255,77,0,0) 70%)",
  "radial-gradient(ellipse 307px 185px at 0% 100%, rgba(212,231,233,0.9), rgba(212,231,233,0) 70%)",
].join(", ");

export default function DeeperAudit() {
  return (
    <section className="py-16 lg:py-[112px]">
      <div className={`${container} grid gap-4 lg:grid-cols-[593fr_511fr]`}>
        <div className="card-shadow flex flex-col gap-[13.5px] rounded-[24px] border border-line bg-white px-[28px] py-[32px] sm:px-[36px] sm:py-[37px]">
          <span className="flex size-[46px] items-center justify-center rounded-[12px] bg-peach-50">
            <img src="/img/thank-you/key.svg" alt="" width={22} height={22} />
          </span>
          <h3 className="mt-1 font-display text-[20px] font-bold leading-[26px] tracking-[-0.3px] text-ink">
            Want a deeper audit? Have these ready
          </h3>
          <ul className="flex flex-col gap-[13.5px]">
            {items.map((t) => (
              <li key={t} className="flex items-center gap-[10px] text-[15px] leading-[22.5px] text-ink">
                <img src="/img/thank-you/tick.svg" alt="" width={18} height={18} className="shrink-0" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="flex flex-col justify-between gap-[30px] rounded-[24px] bg-surface-muted px-[28px] py-[32px] sm:px-[35px] sm:py-[36px]"
          style={{ backgroundImage: rightBg }}
        >
          <div className="flex flex-col gap-[14px]">
            <span className="flex size-[46px] items-center justify-center rounded-[12px] bg-white shadow-[inset_0_-2px_2px_rgba(0,0,0,0.35),inset_0_1.5px_0_rgba(255,255,255,0.3)]">
              <img src="/img/thank-you/chart.svg" alt="" width={22} height={22} />
            </span>
            <h3 className="font-display text-[20px] font-bold leading-[26px] tracking-[-0.3px] text-ink">
              While you wait
            </h3>
            <p className="text-[16px] leading-[25.6px] text-[#3a3733]">
              See how the 4C system brings CAC down, so you know what we’ll look at on the call.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-[10px]">
            <Link
              href="/services"
              className="btn-dark inline-flex items-center justify-center gap-[9px] whitespace-nowrap rounded-[16px] px-[26px] py-[17px] text-[16px] leading-none"
            >
              See how we work
              <img src="/img/thank-you/arrow.svg" alt="" width={18} height={18} />
            </Link>
            <Link
              href="/about"
              className="btn-light inline-flex items-center justify-center whitespace-nowrap rounded-[16px] px-[26px] py-[17px] text-[16px] font-medium leading-none"
            >
              About CACwise
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
