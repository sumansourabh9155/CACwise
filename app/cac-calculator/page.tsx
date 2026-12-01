import Link from "next/link";
import Footer from "../components/Footer";
import Header from "../components/Header";
import JsonLd from "../components/JsonLd";
import { AuditButton, container } from "../components/ui";
import { breadcrumbSchema, faqSchema, ORG_ID } from "../schema";
import { pageMetadata } from "../seo";
import Calculator from "./Calculator";

export const metadata = pageMetadata({
  title: "CAC Calculator: Free Customer Acquisition Cost Tool | CACwise",
  description:
    "Free CAC calculator. Work out blended CAC, break-even CAC and payback from your ad spend, customers, order value and margin. No signup needed.",
  path: "/cac-calculator",
});

const faqs = [
  {
    q: "What is a good CAC?",
    a: "A good CAC is one comfortably below your break-even CAC. There is no universal number, because benchmarks vary by industry, price point and margin. A brand selling a high-margin product can afford a far higher CAC than one with thin margins. Compare your CAC to your own gross profit per customer rather than to other businesses.",
  },
  {
    q: "How do I calculate CAC for ecommerce?",
    a: "Add up what you spent on ads and other acquisition costs (agency fees, creative, tools) in a period, then divide by the number of new customers in the same period. Count first-time buyers only, and use the same dates for spend and customers.",
  },
  {
    q: "What is blended CAC vs new-customer CAC?",
    a: "Blended CAC divides total acquisition spend by all new customers, whatever channel they came from. Channel or new-customer CAC divides one channel's spend by the new customers that channel can be credited with. Blended CAC is harder to game and a good headline number. Channel CAC helps you decide where to move budget.",
  },
  {
    q: "What is break-even CAC?",
    a: "Break-even CAC is the most you can pay to win a customer without losing money. On the first order it is average order value multiplied by gross margin. If customers reliably reorder, you can multiply by the number of orders to get a break-even CAC that includes repeat purchases.",
  },
  {
    q: "Should I include agency fees and creative costs in CAC?",
    a: "Yes, for a full picture. Fully loaded CAC includes ad spend plus the agency, freelancers, creative production and tools that exist to acquire customers. Many teams also track a media-only CAC, but break-even decisions should use the fully loaded number.",
  },
  {
    q: "What is the difference between CAC and ROAS?",
    a: "ROAS is revenue divided by ad spend. CAC is cost per new customer. ROAS ignores margin and whether the buyer was new, so a healthy-looking ROAS can still hide a CAC that loses money. CAC compared with break-even CAC is the stricter test.",
  },
  {
    q: "How often should I recalculate CAC?",
    a: "Monthly is a sensible default, with a weekly look at the trend if you spend heavily. Use consistent periods, and read the trend over several months because a single week can be distorted by sales, launches or delayed purchases.",
  },
];

const appSchema = {
  "@context": "https://schema.org",
  "@type": ["WebApplication", "SoftwareApplication"],
  name: "CAC calculator",
  url: "https://www.cacwise.com/cac-calculator",
  description:
    "Free tool that calculates blended customer acquisition cost, break-even CAC and payback status from ad spend, customers, order value and gross margin.",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: [
    { "@type": "Offer", price: "0", priceCurrency: "USD" },
    { "@type": "Offer", price: "0", priceCurrency: "INR" },
  ],
  provider: { "@type": "Organization", "@id": ORG_ID, name: "CACwise" },
};

const link = "font-medium text-brand-hover underline underline-offset-2 hover:text-ink";
const h3 = "font-display text-[20px] font-bold tracking-[-0.4px] text-ink";
const p = "text-[17px] leading-[1.7] text-body";

export default function CacCalculatorPage() {
  return (
    <main>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "CAC calculator", path: "/cac-calculator" },
          ]),
          faqSchema(faqs),
          appSchema,
        ]}
      />

      <section className="relative overflow-hidden bg-canvas px-5 pb-12 pt-4 lg:pb-[72px] xl:px-[160px]">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 160px 90px at 0% 100%, rgba(213,213,145,0.9), rgba(213,213,145,0) 70%), radial-gradient(ellipse 150px 80px at 100% 0%, rgba(212,231,233,0.75), rgba(212,231,233,0) 75%)",
          }}
        />
        <Header active="None" />
        <div className="relative mx-auto mt-10 flex max-w-[860px] flex-col items-start gap-4 lg:mt-[64px] lg:items-center lg:text-center">
          <p className="eyebrow">Free tool</p>
          <h1 className="font-display text-[clamp(32px,6vw,56px)] font-extrabold leading-[1.06] tracking-[-1.7px] text-ink [text-wrap:balance]">
            CAC calculator: work out your customer acquisition cost
          </h1>
          <p className="max-w-[700px] text-[17px] leading-[1.6] text-body sm:text-[19px]">
            Enter your spend, customers and margins to see your blended CAC, your break-even CAC and whether each new
            customer pays for itself.
          </p>
        </div>
      </section>

      <section className="px-5 pb-16 lg:pb-[88px]">
        <div className={container}>
          <Calculator />
        </div>
      </section>

      <section className="bg-white px-5 py-16 lg:py-[88px]">
        <article className="mx-auto flex w-full max-w-[760px] flex-col gap-5">
          <h2 className="h2 !text-[clamp(28px,4.5vw,40px)]">What is customer acquisition cost (CAC)?</h2>
          <p className={p}>
            Customer acquisition cost is what you spend to win one new customer. It covers ad spend plus the other
            costs of getting that customer, such as agency fees, creative production and marketing tools. It is the
            number that tells you whether your marketing is a business or a hobby.
          </p>

          <h2 className="h2 !text-[clamp(28px,4.5vw,40px)] mt-6">How to calculate CAC</h2>
          <p className={p}>
            The formula is simple: CAC = (ad spend + other acquisition costs) / new customers. Use the same time period
            for both sides, and count first-time buyers only.
          </p>
          <h3 className={h3}>A worked example</h3>
          <p className={p}>
            Say a store spends $8,000 on Meta and Google ads in a month, plus $2,000 on creative and tools. That is
            $10,000 in total. It wins 100 new customers, so CAC = $10,000 / 100 = <strong>$100</strong>.
          </p>
          <p className={p}>
            Now check profitability. Average order value is $80 and gross margin is 50%, so the first order earns $80 x
            0.50 = $40 in gross profit. Break-even CAC on the first order is therefore <strong>$40</strong>, and the
            store loses $60 on every new customer at first. If customers place 3 orders in 12 months, break-even CAC
            becomes $40 x 3 = <strong>$120</strong>. Over the year the store makes $20 per customer, but only after
            funding a $60 gap up front. That gap is why cash flow matters as much as the ratio.
          </p>

          <h2 className="h2 !text-[clamp(28px,4.5vw,40px)] mt-6">CAC vs LTV vs break-even CAC vs ROAS</h2>
          <p className={p}>These four numbers are often mixed up. Each answers a different question.</p>
          <ul className="flex list-disc flex-col gap-2 pl-6 text-[17px] leading-[1.65] text-body">
            <li>
              <strong className="text-ink">CAC</strong> is what you pay to win a customer.
            </li>
            <li>
              <strong className="text-ink">LTV</strong> (lifetime value) is the gross profit a customer brings over
              their relationship with you. Use gross profit, not revenue.
            </li>
            <li>
              <strong className="text-ink">Break-even CAC</strong> is the highest CAC you can afford. It is gross
              profit per customer over the window you care about.
            </li>
            <li>
              <strong className="text-ink">ROAS</strong> is revenue divided by ad spend. It ignores margin and
              whether the buyer was new.
            </li>
          </ul>
          <p className={p}>
            ROAS can look healthy while CAC is underwater, which is why we compare CAC with break-even CAC. Our guide on{" "}
            <Link href="/guides/break-even-roas-vs-cac" className={link}>
              break-even ROAS vs CAC
            </Link>{" "}
            goes deeper.
          </p>

          <h2 className="h2 !text-[clamp(28px,4.5vw,40px)] mt-6">Why CAC rises over time</h2>
          <p className={p}>
            CAC rarely climbs for one reason. Common causes are audience saturation as you scale, creative fatigue,
            more competition pushing up auction prices, and broken or incomplete tracking that makes the algorithm
            optimise on poor signals. A slow or confusing website quietly raises CAC too, because every lost visitor was
            paid for. Seasonality and discount fatigue also play a part. Benchmarks vary widely by industry and margin,
            so judge a rise against your own history and your own break-even.
          </p>

          <h2 className="h2 !text-[clamp(28px,4.5vw,40px)] mt-6">6 ways to lower your CAC</h2>
          <ol className="flex list-decimal flex-col gap-3 pl-6 text-[17px] leading-[1.65] text-body">
            <li>
              <strong className="text-ink">Fix tracking first.</strong> Server-side events and clean conversion data
              help Meta and Google find real buyers.
            </li>
            <li>
              <strong className="text-ink">Ship new creative every week.</strong> Fresh angles beat fatigue, and
              testing finds the hooks that cut cost per customer.
            </li>
            <li>
              <strong className="text-ink">Improve conversion rate.</strong> Faster pages, clearer offers and
              simpler checkouts lower CAC without touching the ads. Our{" "}
              <Link href="/studio" className={link}>
                studio team builds websites and landing pages
              </Link>{" "}
              for exactly this.
            </li>
            <li>
              <strong className="text-ink">Tighten campaign structure.</strong> Consolidate fragmented ad sets and cut
              spend that only retargets people who would have bought anyway.
            </li>
            <li>
              <strong className="text-ink">Raise average order value.</strong> Bundles and thresholds spread the same
              acquisition cost over a bigger first order.
            </li>
            <li>
              <strong className="text-ink">Lift repeat purchases.</strong> Email, WhatsApp and retention offers raise
              break-even CAC even when the CAC itself stays flat.
            </li>
          </ol>
          <p className={p}>
            For a step-by-step version, read{" "}
            <Link href="/guides/how-to-reduce-cac" className={link}>
              how to reduce CAC
            </Link>
            , or see how our{" "}
            <Link href="/services" className={link}>
              performance marketing services
            </Link>{" "}
            tackle each of these.
          </p>

          <h2 className="h2 !text-[clamp(28px,4.5vw,40px)] mt-6">CAC calculator FAQ</h2>
          <div className="flex flex-col gap-3">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-[20px] border border-[rgba(18,18,18,0.04)] bg-canvas p-5 sm:p-6">
                <h3 className={h3}>{f.q}</h3>
                <p className="mt-2 text-[16px] leading-[1.65] text-body">{f.a}</p>
              </div>
            ))}
          </div>
          <p className={`${p} mt-2`}>
            Not sure how to read your result? <Link href="/book-call" className={link}>Book a free audit call</Link>{" "}
            and we will go through your numbers with you.
          </p>
        </article>
      </section>

      <section className="px-5 py-16 lg:py-[88px]">
        <div className={`${container} flex flex-col items-start gap-5 md:items-center md:text-center`}>
          <h2 className="h2 max-w-[700px]">Ready to bring your CAC down?</h2>
          <p className="max-w-[600px] text-[17px] leading-[1.6] text-body">
            Get a free audit of your tracking, creative and campaigns from a founder-led team.
          </p>
          <AuditButton arrow className="px-6 py-4 text-[16px]">
            Get my free audit
          </AuditButton>
        </div>
      </section>

      <Footer />
    </main>
  );
}
