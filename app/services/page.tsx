import JsonLd from "../components/JsonLd";
import { pageMetadata } from "../seo";
import { breadcrumbSchema, serviceSchema } from "../schema";
import type { Metadata } from "next";
import { fixes, offerLine } from "../_kit/content";
import { Banner, Bar, Chapter, CtaBand, h2, Label, Numbered, Ruled, split, Table, Title, bleed } from "../_kit/kit";

export const metadata: Metadata = pageMetadata({
  title: "Meta & Google Ads, Creative, Tracking Services | CACwise",
  description:
    "Everything it takes to lower your CAC: Meta and Google ads, weekly ad creative, server-side tracking and CRO, run by one founder-led team.",
  path: "/services",
});

const schema = [
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]),
  serviceSchema({ name: "Meta Ads management", serviceType: "Paid social advertising", path: "/services", description: "Meta (Facebook and Instagram) ads run by a founder-led team with weekly creative testing and consolidated account structure." }),
  serviceSchema({ name: "Google Ads management", serviceType: "Search and performance advertising", path: "/services", description: "Google Search, Performance Max and YouTube campaigns managed against your break-even CAC." }),
  serviceSchema({ name: "Ad creative production", serviceType: "Advertising creative", path: "/services", description: "Statics, edited UGC and creator videos shipped every week, each built around one distinct idea." }),
  serviceSchema({ name: "Conversion tracking setup", serviceType: "Analytics and tracking", path: "/services", description: "Meta Pixel and Conversions API, Google Enhanced Conversions and GA4, deduplicated so ad platforms learn from real orders." }),
  serviceSchema({ name: "Conversion rate optimisation", serviceType: "CRO", path: "/services", description: "Landing page speed fixes and A/B tests on headlines, offers and layouts." }),
];

const levers = [
  ["Landing pages + conversion", "Pages built for your ad traffic, then A/B tested on headlines, offers and layout."],
  ["SEO + AI search", "Improve how you show up on Google and in AI answers such as ChatGPT and Perplexity. No one can guarantee placement."],
  ["LinkedIn Ads for B2B", "Reach decision-makers by role and company, with lead forms that sync to your CRM."],
  ["Email + WhatsApp flows", "Welcome, abandoned-cart and win-back flows that turn first buyers into repeat buyers."],
  ["Click-to-WhatsApp", "Ads that open a WhatsApp chat, with instant replies and lead qualification."],
  ["Creator videos", "Customer-style (UGC) and creator content sourced, briefed and edited for ads."],
  ["Growth dashboards", "One live view of spend, MER (revenue ÷ marketing spend), new-customer CAC and payback."],
] as const;

const terms = [
  ["A monthly fee", "Scoped to your ad spend and creative volume, in writing after your audit call."],
  ["At least 8 new creatives", "Every month. If month one’s aren’t live within 30 days, month one is free. Terms below."],
  ["3-month minimum", "Long enough to test properly, then month to month. The 3 founding brands can leave after their free 30 days."],
  ["Ad spend", "Paid by you directly to Meta and Google."],
  ["Ownership", "You own every ad account, pixel and creative."],
] as const;

const guarantee = [
  ["What counts", "A new static or video ad, ready to run. Resized copies of the same ad don’t count."],
  ["When 30 days starts", "The day we have access to your ad accounts, your brand assets and product details."],
  ["Your part", "Approve or comment within 2 working days. Any extra waiting time is added to the 30 days."],
  ["What “free” means", "No management fee for month one. Ad spend paid to Meta or Google isn’t refunded."],
] as const;

const weekly = [
  ["Monday account review", "We read the numbers and set the week’s tests."],
  ["New creative live mid-week", "Fresh concepts go into the account."],
  ["A 3-minute Friday update", "Results, lessons and what comes next."],
  ["Monthly strategy call", "Revenue, CAC and next month’s plan."],
] as const;

export default function TrialServices() {
  return (
    <>
      <JsonLd data={schema} />
      <Banner shape="wave" palette="warm" />
      <Title
        note="One team runs your ads, makes your creative and fixes your tracking. You get one weekly update and one number to watch: what each new customer costs."
        title="Everything it takes to lower your CAC."
        foot={
          <>
            <Label>Four fixes<br />Services</Label>
            <a href="#tracking" className="flex justify-between text-[14px]">
              Scroll to read <span aria-hidden>↓</span>
            </a>
          </>
        }
      />

      {fixes.map((f, i) => (
        <Chapter key={f.id} id={f.id} num={`0${i + 1}`} name={f.name} title={f.title} text={f.text} cover={f.cover} cta="Talk to expert" href="/book-call" color={f.color} shape={f.shape} palette={f.palette} />
      ))}

      <Ruled label="Extra levers">
        <div className={split}>
          <div>
            <h2 className={h2}>More ways to lower CAC</h2>
            <p className="mt-4 max-w-[360px] text-[15px] leading-[1.6]">Added when your account is ready for them. Each one is scoped on your audit call.</p>
          </div>
          <Numbered items={levers} />
        </div>
      </Ruled>

      <section className={`${bleed} py-3 md:py-10`}>
        <div className="bg-black p-4 py-10 text-white md:p-[22px] md:py-20">
          <div className={split}>
            <h2 className={h2}>Simple terms,<br />no lock‑ins</h2>
            <Table dark head={["Term", "What it means"]} rows={terms} />
          </div>
        </div>
      </section>

      <Ruled id="guarantee" label="Creative guarantee">
        <div className={split}>
          <h2 className={h2}>8 creatives in 30 days,<br />or month one is free</h2>
          <Table head={["Term", "What it means"]} rows={guarantee} />
        </div>
      </Ruled>

      <Ruled label="Every week">
        <div className={split}>
          <h2 className={h2}>What you get every week</h2>
          <div>
            <Table head={["When", "What happens"]} rows={weekly} />
            <p className="my-6 text-[15px]">Need a website, app or AI tool built? CACwise Studio designs and builds them, launch-ready.</p>
            <Bar href="/studio">Explore Studio</Bar>
          </div>
        </div>
      </Ruled>

      <CtaBand lead={`A free 20-point audit of your ads, tracking and landing page, plus 3 ad concepts. Yours to keep, even if you don’t hire us. ${offerLine}.`} />
    </>
  );
}
