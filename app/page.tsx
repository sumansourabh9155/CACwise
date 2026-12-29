import JsonLd from "./components/JsonLd";
import { pageMetadata } from "./seo";
import { faqSchema } from "./schema";
import type { Metadata } from "next";
import Image from "next/image";
import { faqItems } from "./components/faq-data";
import { offer } from "./site";
import { Banner, ButtonLink, C, Card, Chapter, CtaBand, Faq, h2, Label, Numbered, Ruled, split, Stats, Title, bleed } from "./_kit/kit";
import { fixes, offerLine, promises } from "./_kit/content";

export const metadata: Metadata = pageMetadata({
  title: "CACwise: Meta & Google Ads Agency That Lowers Your CAC",
  description:
    "Founder-led Meta & Google ads agency. We fix tracking, ship 8+ ad creatives a month and lower your CAC. Start with a free 20-point audit.",
  path: "/",
});

const channels = [
  ["Meta Ads", "meta"],
  ["Google Ads", "googleads"],
  ["YouTube", "youtube"],
  ["LinkedIn Ads", "linkedin"],
  ["GA4", "googleanalytics"],
  ["Shopify", "shopify"],
  ["WooCommerce", "woocommerce"],
] as const;

const leaks = [
  ["Meta can’t see all your sales", "Without Conversions API, some orders never reach Meta. It then learns from the wrong buyers."],
  ["Your ads look the same", "Meta’s Andromeda system groups look-alike ads and shows fewer of them. Five versions of one idea act like one ad."],
  ["Budget is spread too thin", "Dozens of small ad sets each get too little data to learn, so none of them can scale."],
  ["The page loses the click", "More than half of mobile visits are abandoned when a page takes over 3 seconds to load (Google research)."],
] as const;

const steps = [
  ["Week 1: audit", "We review your ad accounts, tracking, creatives, landing pages and margins, then agree your break-even CAC."],
  ["Weeks 2–6: fix and test", "Tracking fixed in week 2. New creative every week. Campaigns merged into a few that can take more budget."],
  ["Months 2–3: scale", "Budget moves to the winning ads while new-customer CAC stays under your break-even line."],
] as const;

const fit = ["You spend $2,000+ a month on Meta or Google ads", "Your margins or repeat customers can pay for growth", "You sell online or win customers through ads", "You want profitable revenue, not ROAS screenshots"];
const notFit = ["You spend under $2,000 a month on ads", "Margins are too thin to survive a 2.5x ROAS", "You want guaranteed ROAS before we’ve seen your data", "You want results without giving us account access"];

export default function TrialHome() {
  return (
    <>
      <JsonLd data={faqSchema(faqItems)} />
      {/* On desktop the opening fills the first screen, with the foot line at the bottom. */}
      <div className="flex flex-col md:min-h-[calc(100svh-56px)]">
      <Banner shape="rise" palette="warm" className="h-[130px] md:h-[28svh] md:min-h-[190px]" />
      <Title
        note="We fix your tracking, make your ads and run them, so every new customer costs less. CAC is what you pay to win one customer."
        title={<>Scale your ad spend, not your CAC.</>}
        foot={
          <>
            <Label>For growing brands spending<br />$2,000+ a month on ads</Label>
            <a href="#leaks" className="flex justify-between text-[14px]">
              Scroll to read <span aria-hidden>↓</span>
            </a>
          </>
        }
      >
        <ButtonLink tone="orange">Get my free audit</ButtonLink>
        <p className="mt-3 max-w-[520px] text-[15px] leading-[1.45]">
          <strong className="font-medium">{offerLine}.</strong> You pay only your ad spend.
        </p>
      </Title>
      </div>

      <Ruled label="Platforms we run">
        <ul className="flex flex-wrap items-center gap-x-10 gap-y-4 py-2 text-[18px] xl:justify-between">
          {channels.map(([name, logo]) => (
            <li key={name} className="flex items-center gap-2.5">
              {/* eslint-disable @next/next/no-img-element */}
              {logo === "woocommerce" ? (
                // This file is the wordmark, so it stands in for the written name.
                <img src={`/img/logos/${logo}.svg`} alt={name} width={108} height={22} />
              ) : (
                <>
                  <img src={`/img/logos/${logo}.svg`} alt="" width={24} height={24} />
                  {name}
                </>
              )}
            </li>
          ))}
        </ul>
      </Ruled>

      <Ruled label="Sound familiar?" id="leaks">
        <h2 className="max-w-[620px] text-[36px] leading-[1.04] tracking-[-0.025em] md:text-[54px]">
          More ad spend, fewer new customers. When your CAC rises, it’s usually one of four leaks.
        </h2>
        <div className={`${split} mt-14 md:mt-28`}>
          <div />
          <Numbered items={leaks} />
        </div>
      </Ruled>

      <section className={`${bleed} py-3 md:py-10`}>
        <figure className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex flex-col justify-between gap-6 bg-black p-4 text-white md:p-[22px]">
            <span aria-hidden className="text-[64px] leading-[0.6]">“</span>
            <div className="relative aspect-[4/5] w-full max-w-[260px] self-center md:max-w-[clamp(260px,22vw,480px)]">
              <Image src="/img/about/founder.jpg" alt="Arti Mahto, founder of CACwise" fill sizes="(min-width: 768px) 25vw, 260px" className="object-cover object-[50%_22%]" />
            </div>
            <figcaption>
              <p className="text-[15px]">Arti Mahto</p>
              <Label className="mt-1 text-[#8a8a8a]">Founder, CACwise</Label>
            </figcaption>
          </div>
          <blockquote className="p-4 md:p-[22px]" style={{ background: C.sage }}>
            <p className="max-w-[640px] text-[30px] leading-[1.1] tracking-[-0.02em] md:text-[46px]">
              Brands were paying more every quarter for each new customer, while tracking, creative and campaigns sat with different people who rarely talked.
            </p>
          </blockquote>
        </figure>
      </section>

      <Ruled className="!pb-2">
        <h2 className={h2}>Four fixes, run every week.<br />Each one closes a leak.</h2>
      </Ruled>
      {fixes.map((f, i) => (
        <Chapter key={f.id} num={`0${i + 1}`} name={f.name} title={f.title} text={f.text} cover={f.cover} cta={`See the ${f.name.toLowerCase()} fix`} href={`/services#${f.id}`} color={f.color} shape={f.shape} palette={f.palette} />
      ))}

      <Ruled label="How it starts">
        <div className={split}>
          <h2 className={h2}>Three steps from audit to scale</h2>
          <Numbered items={steps} />
        </div>
      </Ruled>

      <Stats label="What we commit to" lead="Four promises you can hold us to" items={promises} />

      <Ruled label="Fit check">
        <div className="grid gap-10 md:grid-cols-2 md:gap-8">
          {([["You’re a fit if…", fit, "+"], ["Not a fit yet if…", notFit, "−"]] as const).map(([title, list, mark]) => (
            <div key={title}>
              <h2 className="mb-6 text-[30px] tracking-[-0.02em]">{title}</h2>
              <ul>
                {list.map((t) => (
                  <li key={t} className="flex items-start justify-between gap-4 border-b border-black/30 py-4 text-[16px] first:border-t">
                    {t}
                    <span aria-hidden className="text-[22px] leading-none">{mark}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Ruled>

      <section className={`${bleed} py-3 md:py-10`}>
        <div className="p-4 md:p-[22px]" style={{ background: C.orange }}>
          <div className="border-t border-black pt-4">
            <Label>CACwise give-back</Label>
            <div className={`${split} mt-6`}>
              <h2 className="text-[44px] leading-[0.98] tracking-[-0.035em] md:text-[68px]">3 brands,<br />no fee</h2>
              <div className="max-w-[620px]">
                <p className="text-[24px] leading-[1.2] md:text-[30px]">We run your ads, ship 8+ new creatives a month and fix your tracking. You only pay your ad spend.</p>
                <p className="mt-4 text-[15px]">No management fee for {offer.period}. The founder runs your account personally, then you continue month to month or walk away.</p>
                <ul className="mt-8">
                  {[
                    ["A brand worth backing", "A real product, a team that acts on the work, and $2,000+ a month in ad spend."],
                    ["Honest feedback", "Tell us what’s working and what isn’t, every month."],
                    ["Your story, if we earn it", "A short video and a case study with your numbers, only if you’re happy and you approve it."],
                  ].map(([t, b]) => (
                    <li key={t} className="grid gap-1 border-t border-black/40 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
                      <h3 className="text-[16px]">{t}</h3>
                      <p className="text-[14px] leading-[1.55]">{b}</p>
                    </li>
                  ))}
                </ul>
                <div className="mt-4">
                  <ButtonLink>Get my free audit</ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Ruled label="The rest of the funnel">
        <h2 className={`${h2} mb-10`}>Same team, scoped<br />on your audit call.</h2>
        <div className="grid gap-x-3 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          <Card href="/studio" title="Landing pages" text="Copy, design and build, then A/B tested." shape="funnel" palette="warm" bar={C.lilac} />
          <Card href="/studio" title="Website + store builds" text="Faster pages and a smoother checkout." shape="tiles" palette="mono" bar={C.orange} />
          <Card href="/studio" title="Social media content" text="Organic posts and Reels that feed the ads." shape="bloom" palette="lilac" bar={C.lilac} />
          <Card href="/studio" title="Ad-ready brand kit" text="Logo, colours, type and ad templates." shape="ring" palette="orange" bar={C.orange} />
        </div>
      </Ruled>

      <Ruled label="FAQ">
        <div className={split}>
          <h2 className={h2}>Straight answers before you book</h2>
          <Faq items={faqItems} />
        </div>
      </Ruled>

      <CtaBand />
    </>
  );
}
