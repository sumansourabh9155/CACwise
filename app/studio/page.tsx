import JsonLd from "../components/JsonLd";
import { pageMetadata } from "../seo";
import { breadcrumbSchema, serviceSchema } from "../schema";
import type { Metadata } from "next";
import { Banner, ButtonLink, C, Card, CtaBand, h2, Label, Numbered, Ruled, split, Table, Title, bleed } from "../_kit/kit";

export const metadata: Metadata = pageMetadata({
  title: "Website, App & AI Development Studio | CACwise Studio",
  description:
    "Websites, online stores, apps and AI tools designed and built launch-ready, with tracking, speed and SEO set up. Founder-led studio from CACwise.",
  path: "/studio",
});

const schema = [
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Studio", path: "/studio" },
  ]),
  serviceSchema({ name: "Website and online store development", serviceType: "Web development", path: "/studio", description: "Marketing sites, Shopify, WooCommerce and custom stores built to convert paid and organic traffic." }),
  serviceSchema({ name: "AI and automation development", serviceType: "AI development", path: "/studio", description: "AI agents, chatbots, LLM integrations and workflow automation that qualify leads and reply in seconds." }),
  serviceSchema({ name: "UI/UX and product design", serviceType: "Product design", path: "/studio", description: "Research, flows, prototypes and design systems designed around how customers are won." }),
];

const checklist = [
  ["Analytics + conversion tracking", "Included"],
  ["Fast pages, mobile first", "Included"],
  ["SEO + AI search basics", "Included"],
  ["Key flows tested: sign-up, checkout, lead", "Included"],
  ["90-day growth plan at handover", "Included"],
] as const;

const alsoOnRequest = ["Web + mobile apps", "B2B + B2C platforms", "Machine learning", "Brand identity", "Social media content"];

const checks = [
  ["Tracking from launch", "Conversion events set up in GA4, Meta and Google."],
  ["Basics before go‑live", "Speed, SEO and AI-search basics are done."],
  ["Tested on real devices", "Sign-up, checkout and lead flows."],
  ["A 90-day growth plan", "Channels, budgets and first ads to run."],
] as const;

const stages = [
  ["Discover", "Goals, users and how the product will win customers. You get a scope and timeline."],
  ["Design", "Flows, wireframes and a clickable prototype you can test before we build."],
  ["Build", "Weekly demos, so you see progress and steer as we go."],
  ["Launch + grow", "Tracking live, launch checklist done and a 90-day growth plan in hand."],
] as const;

const models = [
  ["Fixed-scope projects", "A clear scope, timeline and fee agreed after a discovery call."],
  ["Monthly product team", "Design, engineering and AI on a monthly plan, for products that keep evolving."],
  ["Founder-led", "Every project is led by the founder. Specialist engineers join for larger builds."],
  ["You own everything", "Code, designs, data and accounts are yours from day one."],
] as const;

export default function TrialStudio() {
  return (
    <>
      <JsonLd data={schema} />
      <Banner shape="tiles" palette="lilac" />
      <Title
        note="Websites, apps, platforms and AI tools, designed and built by the team that runs growth. Everything we build launches ready to acquire customers."
        title="Products built to win customers."
        foot={
          <>
            <Label>CACwise Studio<br />Design, build + AI</Label>
            <div className="flex flex-wrap gap-4">
              <ButtonLink>Book a discovery call</ButtonLink>
            </div>
          </>
        }
      />

      <Ruled label="What we build">
        <h2 className={`${h2} mb-10`}>Design, engineering and AI<br />under one roof.</h2>
        <div className="grid gap-x-3 gap-y-12 md:grid-cols-3">
          <Card href="/book-call" title="Websites + online stores" sub="Built to convert paid and organic traffic" text="Marketing sites, Shopify, WooCommerce and custom stores." shape="tiles" palette="mono" bar={C.lilac} />
          <Card href="/book-call" title="AI + automation" sub="Qualify leads and reply in seconds" text="AI agents, chatbots, LLM integrations and workflow automation." shape="bloom" palette="lilac" bar={C.orange} />
          <Card href="/book-call" title="UI/UX + product design" sub="Fewer drop-offs before first value" text="Research, flows, prototypes and design systems." shape="wave" palette="sage" bar={C.lilac} />
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-black/30 pt-5 md:flex-row md:items-center md:justify-between">
          <Label>Also on request</Label>
          <ul className="flex flex-wrap gap-x-10 gap-y-2 text-[17px]">
            {alsoOnRequest.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </Ruled>

      <section className={`${bleed} py-3 md:py-10`}>
        <div className="p-4 md:p-[22px]" style={{ background: C.lilac }}>
          <div className="border-t border-black pt-4">
            <div className={split}>
              <p className="text-[48px] leading-[0.95] tracking-[-0.035em] md:text-[72px]">Launch<br />checklist</p>
              <div>
                <h2 className="text-[30px] leading-[1.08] tracking-[-0.02em] md:text-[38px]">Launch‑ready, not just finished</h2>
                <p className="mb-10 mt-4 max-w-[520px] text-[15px] leading-[1.6]">Every build ships with what you need to start winning customers on day one.</p>
                <Table head={["Every build", "Status"]} rows={checklist} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Ruled label="Our difference">
        <div className={split}>
          <h2 className={h2}>What ships with it</h2>
          <Numbered items={checks} />
        </div>
      </Ruled>

      <Ruled label="How a project runs">
        <div className={split}>
          <h2 className={h2}>Four stages, one team</h2>
          <Numbered items={stages} />
        </div>
      </Ruled>

      <section className={`${bleed} py-3 md:py-10`}>
        <div className="bg-black p-4 py-10 text-white md:p-[22px] md:py-20">
          <div className={split}>
            <h2 className={h2}>Ways to<br />work with us</h2>
            <div>
              <Table dark head={["Model", "How it works"]} rows={models} />
              <p className="mb-4 mt-10 text-[15px] leading-[1.6]">Ready to grow? The same team can run your ads, creative and tracking. No handover, no re-briefing.</p>
              <ButtonLink tone="white" href="/services">See growth services</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <CtaBand action="Book a discovery call" title="Have something to build?" lead="Tell us what you need. We’ll come back with a scope, a timeline and how it will help you win customers. Free discovery call, no obligation." />
    </>
  );
}
