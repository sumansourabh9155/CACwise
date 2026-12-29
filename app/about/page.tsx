import JsonLd from "../components/JsonLd";
import { pageMetadata } from "../seo";
import { ORG_ID, breadcrumbSchema } from "../schema";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "../site";
import { offerLine, promises } from "../_kit/content";
import Glyph from "../_kit/Glyph";
import { Banner, C, CtaBand, h2, Label, Numbered, Ruled, split, Stats, Table, bleed, wrap } from "../_kit/kit";

export const metadata: Metadata = pageMetadata({
  title: "About CACwise: Founder-led Performance Marketing Agency",
  description:
    "Meet Arti Mahto and the founder-led team making every new customer cheaper to win, with Meta and Google ads, creative, tracking and a studio.",
  path: "/about",
});

const schema = [
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${site.url}/about`,
    name: "About CACwise",
    about: { "@id": ORG_ID },
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/about#arti-mahto`,
    name: "Arti Mahto",
    jobTitle: "Founder",
    image: `${site.url}/img/about/founder.jpg`,
    url: `${site.url}/about`,
    worksFor: { "@id": ORG_ID },
    knowsAbout: ["Performance marketing", "Customer acquisition cost", "Product design", "AI"],
    ...(site.founderLinkedin ? { sameAs: [site.founderLinkedin] } : {}),
  },
];

const rules = [
  ["Revenue over vanity metrics", "We report blended MER (total revenue ÷ total marketing spend), new-customer CAC and contribution margin. Reach and CTR stay in the appendix."],
  ["Creative is the lever", "Ad platforms now target by reading the ad itself. The team with more distinct ideas wins."],
  ["You own everything", "Your ad accounts, pixels, data and creatives stay yours. Ad spend never passes through us."],
  ["Guarantee the work, not luck", "We promise what we control: creative delivered on time and a weekly update. Never a ROAS number we haven’t earned."],
] as const;

const rhythm = [
  ["Monday: account review", "Spend, CAC, MER, creative winners and losers. We set the week’s tests."],
  ["Tue – Thu: creative sprint", "Brief, produce and launch new concepts. Landing page tests go live."],
  ["Friday: your update", "A 3-minute video or WhatsApp note: results, what we learned, next week."],
  ["Monthly: strategy call", "A one-page report on revenue, CAC and next month’s plan."],
  ["Quarterly: business review", "What to scale, which new channels to test, and whether scope should change."],
] as const;

export default function TrialAbout() {
  return (
    <>
      <JsonLd data={schema} />
      <Banner shape="bloom" palette="warm" />
      <section className={`${wrap} py-5 md:pb-16`}>
        <div className={split}>
          <div className="flex flex-col justify-between gap-6">
            <Label>About CACwise</Label>
            <Label>(Scroll)</Label>
          </div>
          <div>
            <h1 className="max-w-[760px] text-[36px] leading-[1.04] tracking-[-0.025em] md:text-[58px]">
              CAC is customer acquisition cost. Wise is how we spend it. We make every new customer cheaper to win.
            </h1>
            <p className="mt-12 max-w-[420px] text-[20px] leading-[1.35]">The name is the whole promise: bring that number down while you grow.</p>
          </div>
        </div>
      </section>

      <Ruled label="The founder">
        <div className={split}>
          <div>
            <h2 className={h2}>Hi, I’m Arti Mahto.</h2>
            <div className="relative mt-8 aspect-[4/5] w-full max-w-[420px] md:max-w-[clamp(420px,30vw,620px)]">
              <Image src="/img/about/founder.jpg" alt="Arti Mahto, founder of CACwise" fill sizes="(min-width: 768px) 32vw, 100vw" className="object-cover object-[50%_22%]" priority />
            </div>
            <div aria-hidden className="h-3 max-w-[420px] md:max-w-[clamp(420px,30vw,620px)]" style={{ background: C.lilac }} />
          </div>
          <div className="max-w-[620px]">
            <p className="border-b border-black/30 pb-6 text-[22px] leading-[1.3] md:text-[26px]">
              I work where performance marketing, product design and AI meet.
            </p>
            <div className="mt-6 flex flex-col gap-4 text-[16px] leading-[1.65]">
              <p>I look at an ad account the way a product team looks at a funnel: where people drop off, what they need to see, and what it really costs to win each customer.</p>
              <p>I kept seeing the same pattern: brands paying more every quarter for each new customer, while tracking, creative and campaigns sat with different people who rarely talked. CACwise puts all three in one team, with one number to watch.</p>
              <p>CACwise is founder-led on purpose. We take a handful of brands at a time, and I lead every account personally.</p>
              <p>
                Alongside growth, <Link href="/studio" className="underline underline-offset-4">CACwise Studio</Link> designs and builds websites, apps, platforms and AI tools. Every project faces the same test: will it help you win customers for less?
              </p>
              {site.founderLinkedin && (
                <p>
                  <a href={site.founderLinkedin} className="underline underline-offset-4">Connect on LinkedIn</a>
                </p>
              )}
            </div>
          </div>
        </div>
      </Ruled>

      <section className={`${bleed} py-3 md:py-10`}>
        <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" style={{ background: C.paper }}>
          <div className="min-h-[240px] overflow-hidden">
            <Glyph shape="ring" palette="mono" rows={72} />
          </div>
          <div className="p-4 md:p-8">
            <Label className="mb-6">What we believe</Label>
            <h2 className={`${h2} mb-10`}>Four rules we run every account by</h2>
            <Numbered items={rules} />
          </div>
        </div>
      </section>

      <section className={`${bleed} py-3 md:py-10`}>
        <div className="bg-black p-4 py-10 text-white md:p-[22px] md:py-20">
          <div className={split}>
            <h2 className={h2}>A rhythm you can<br />set your watch by</h2>
            <Table dark head={["When", "What happens"]} rows={rhythm} />
          </div>
        </div>
      </section>

      <Stats label="Written into every plan" lead="Four promises you can hold us to" items={promises} />

      <CtaBand lead={`A free 20-point audit of your ads, tracking and landing page, plus 3 ad concepts. Yours to keep, even if you don’t hire us. ${offerLine}.`} />
    </>
  );
}
