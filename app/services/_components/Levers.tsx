import Link from "next/link";
import { SectionHead, container } from "../../components/ui";

const levers = [
  ["fix-layout", "Landing pages + CRO", "Pages built for your ad traffic, then A/B tested on headlines, offers and layout."],
  ["lever-search", "SEO + AI search", "Rank on Google and get recommended by ChatGPT, Perplexity and Google AI answers."],
  ["lever-users", "LinkedIn Ads for B2B", "Reach decision-makers by role and company, with lead forms that sync to your CRM."],
  ["lever-mail", "Email + WhatsApp flows", "Welcome, abandoned-cart and win-back flows that turn first buyers into repeat buyers."],
  ["lever-chat", "Click-to-WhatsApp", "Ads that open a WhatsApp chat, with instant replies and lead qualification."],
  ["lever-video", "Creator videos", "UGC and creator content sourced, briefed and edited for ads."],
  ["lever-chart", "Growth dashboards", "One live view of spend, MER, new-customer CAC and payback."],
];

export default function Levers() {
  return (
    <section className={`${container} pt-[72px] md:pt-[112px]`}>
      <div className="flex justify-start [&_h2]:[text-wrap:balance] max-sm:[&>div]:items-start max-sm:[&>div]:text-left sm:justify-center">
        <SectionHead
          eyebrow="More ways to lower CAC"
          title="Extra levers, once the basics are working"
          lead="Added when your account is ready for them. Each one is scoped on your audit call."
        />
      </div>
      <ul className="[scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-5 mt-[44px] scroll-px-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-8 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:pb-0">
        {levers.map(([icon, title, text]) => (
          <li
            key={title}
            className="flex w-full flex-col gap-[12px] rounded-[20px] border border-line bg-white px-6 py-[25px] shadow-[0_18px_22px_-6px_rgba(32,28,24,0.2),0_2px_2px_rgba(32,28,24,0.04)] w-[78%] max-w-[300px] shrink-0 snap-start sm:w-[calc(50%-8px)] sm:max-w-none sm:shrink lg:w-[calc((100%-48px)/4)]"
          >
            <span className="flex size-[46px] items-center justify-center rounded-[12px] bg-peach-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/img/services/${icon}.svg`} alt="" className="size-[22px]" />
            </span>
            <h3 className="font-display text-[18px] font-bold tracking-[-0.3px] text-ink">{title}</h3>
            <p className="text-[15px] leading-[22.5px] text-secondary">{text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-1 flex items-center gap-1.5 text-[14px] text-secondary sm:hidden">
        Swipe to see all {levers.length}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/services/arrow.svg" alt="" className="size-[14px] opacity-60" />
      </p>
      <Link
        href="/studio"
        className="mt-6 sm:mt-4 flex flex-col gap-4 rounded-[20px] border border-line bg-white px-[25px] py-[21px] sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center gap-[14px]">
          <span className="flex size-[46px] shrink-0 items-center justify-center rounded-[12px] bg-[#ede8fa]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/services/studio-cpu.svg" alt="" className="size-[22px]" />
          </span>
          <div className="flex flex-col gap-px">
            <p className="text-[17px] font-semibold text-ink">Need a website, app or AI tool built?</p>
            <p className="text-[15px] text-secondary">CACwise Studio designs and builds them, launch-ready.</p>
          </div>
        </div>
        <span className="flex items-center gap-[7.5px] text-[15px] font-semibold text-ink">
          Explore Studio
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/services/arrow.svg" alt="" className="size-[18px]" />
        </span>
      </Link>
    </section>
  );
}
