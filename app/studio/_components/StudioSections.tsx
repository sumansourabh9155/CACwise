import Link from "next/link";
import { site } from "../../site";
import { Icon, StudioEyebrow, cardBase, PURPLE, h2Cls, headStack } from "./shared";

const P = "/img/studio";

/* ---------------------------------- Build --------------------------------- */

const builds = [
  { icon: "build-1", title: "Websites + online stores", body: "Marketing sites, Shopify, WooCommerce and custom stores.", angle: "Built to convert paid and organic traffic." },
  { icon: "build-2", title: "AI + automation", body: "AI agents, chatbots, LLM integrations and workflow automation.", angle: "Qualify leads and reply in seconds, 24/7." },
  { icon: "build-3", title: "UI/UX + product design", body: "Research, flows, prototypes and design systems.", angle: "Fewer drop-offs between first visit and first value." },
];

const alsoOnRequest = [
  { icon: "pill-1", label: "Web + mobile apps" },
  { icon: "pill-2", label: "B2B + B2C platforms" },
  { icon: "pill-3", label: "Machine learning" },
  { icon: "pill-4", label: "Brand identity" },
  { icon: "pill-5", label: "Social media content" },
];

export function Build() {
  return (
    <section className="bg-lavender px-5 py-[64px] md:py-[104px]">
      <div className="mx-auto flex max-w-[1120px] flex-col items-stretch gap-[44px] md:items-center">
        <div className={`${headStack} max-w-[801px] gap-[15px]`}>
          <StudioEyebrow>What we build</StudioEyebrow>
          <h2 className={h2Cls}>Design, engineering and AI under one roof</h2>
          <p className="max-w-[681px] text-[18px] leading-[27.9px] text-secondary">
            Three things we do most, and more on request. Each one is designed around how you will win customers.
          </p>
        </div>
        <div className="grid w-full gap-4 lg:grid-cols-3">
          {builds.map((b) => (
            <div key={b.title} className={`${cardBase} flex flex-col gap-3 px-[28px] pb-[27px] pt-[29px]`}>
              <span className="flex size-[52px] items-center justify-center rounded-[12px] bg-[#ede8fa]">
                <Icon src={`${P}/${b.icon}.svg`} size={22} />
              </span>
              <h3 className="font-display text-[20px] font-bold leading-[26px] tracking-[-0.3px] text-ink">{b.title}</h3>
              <p className="text-pretty text-[16px] leading-[25.6px] text-secondary">{b.body}</p>
              <div className="mt-auto flex flex-col gap-[16px] border-t border-line pt-[12px] text-[14px] leading-[20.3px] xl:flex-row xl:gap-[8px]">
                <span className="shrink-0 font-semibold text-brand-hover">Growth angle</span>
                <span className="text-ink">{b.angle}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col items-start gap-4 md:items-center xl:flex-row">
          <p className="text-[14px] font-semibold leading-[17px] text-[#2e1a78]">Also on request:</p>
          <div className="flex flex-wrap justify-start gap-2 md:justify-center">
            {alsoOnRequest.map((a) => (
              <span key={a.label} className="inline-flex items-center gap-2 rounded-full bg-white px-[14px] py-2 text-[14px] font-medium leading-[17px] text-ink">
                <Icon src={`${P}/${a.icon}.svg`} size={18} />
                {a.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Difference ------------------------------- */

const checks = [
  "Conversion events set up in GA4, Meta and Google from launch",
  "Speed, SEO and AI-search basics done before go‑live",
  "Sign-up, checkout and lead flows tested on real devices",
  "A 90-day growth plan: channels, budgets and first ads to run",
];

export function Difference() {
  return (
    <section className="px-5 pt-[64px] md:pt-[112px]">
      <div className="mx-auto grid max-w-[1120px] gap-4 lg:grid-cols-[minmax(0,582fr)_minmax(0,522fr)]">
        <div className="rounded-[24px] bg-navy px-[28px] py-10 sm:p-10">
          <p className="text-[15px] font-semibold leading-none text-[#b3a6ee]">Our difference</p>
          <h2 className="mt-[14px] font-display text-[min(40px,10.2vw)] sm:text-[44px] font-extrabold leading-[1.06] tracking-[-1.3px] text-white">
            Launch‑ready, not just finished
          </h2>
          <p className="mt-[14px] text-[17px] leading-[26.4px] text-navy-muted">
            Most studios hand over a beautiful product and walk away. Ours ship with everything needed to start winning customers on day one.
          </p>
          <ul className="mt-[26px] flex flex-col gap-[14px]">
            {checks.map((c) => (
              <li key={c} className="flex items-start gap-3 text-pretty text-[16px] leading-[25.6px] text-[#e6edf3]">
                <span className="mt-[3px] shrink-0"><Icon src={`${P}/check-green.svg`} size={20} /></span>
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div
          className="flex flex-col items-start justify-center gap-5 rounded-[24px] px-5 py-[64px] sm:px-10"
          style={{
            backgroundColor: "#faf9f6",
            backgroundImage:
              "radial-gradient(ellipse 22% 26% at 0% 100%, rgba(196,184,226,0.95), rgba(196,184,226,0) 70%), radial-gradient(ellipse 22% 26% at 100% 90%, rgba(91,95,199,0.35), rgba(91,95,199,0) 70%), radial-gradient(ellipse 34% 20% at 50% 0%, rgba(237,232,250,0.9), rgba(237,232,250,0) 75%)",
          }}
        >
          <div className="flex flex-col gap-[14px]">
            <span
              className="flex size-[46px] items-center justify-center rounded-[12px] bg-white"
              style={{ boxShadow: "inset 0 -2px 2px rgba(0,0,0,0.35), inset 0 1.5px 0 rgba(255,255,255,0.3)" }}
            >
              <Icon src={`${P}/trend.svg`} size={22} />
            </span>
            <h3 className="text-balance font-display text-[24px] font-bold leading-[30px] tracking-[-0.4px] text-ink">When you’re ready to grow</h3>
            <p className="max-w-[443px] text-[16px] leading-[25.6px] text-[#3a3733]">
              The same team can run your ads, creative and tracking. No handover, no re-briefing, no lost context.
            </p>
          </div>
          <Link
            href="/services"
            className="btn-dark mt-[6px] inline-flex items-center gap-[10px] whitespace-nowrap rounded-[16px] px-[26px] py-[17px] text-[16px] leading-none"
          >
            See growth services
            <Icon src={`${P}/arrow-white.svg`} size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Stages ---------------------------------- */

const stages = [
  { n: 1, title: "Discover", body: "Goals, users and how the product will win customers. You get a scope and timeline." },
  { n: 2, title: "Design", body: "Flows, wireframes and a clickable prototype you can test before we build." },
  { n: 3, title: "Build", body: "Weekly demos, so you see progress and steer as we go." },
  { n: 4, title: "Launch + grow", body: "Tracking live, launch checklist done and a 90-day growth plan in hand." },
];

export function Stages() {
  return (
    <section className="px-5 pt-[64px] md:pt-[112px]">
      <div className="mx-auto flex max-w-[1120px] flex-col items-stretch gap-[44px]">
        <div className={`${headStack} gap-[15px]`}>
          <StudioEyebrow color="#ff4d00">How a project runs</StudioEyebrow>
          <h2 className={h2Cls}>Four stages, one team</h2>
        </div>
        <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((s) => (
            <div key={s.n} className={`${cardBase} flex flex-col gap-3 px-[28px] pb-[27px] pt-[29px]`}>
              <div className="flex items-center justify-between">
                <span
                  className="flex size-[46px] items-center justify-center rounded-[12px] bg-ink"
                  style={{ boxShadow: "inset 0 -2px 2px rgba(0,0,0,0.35), inset 0 1.5px 0 rgba(255,255,255,0.3)" }}
                >
                  <Icon src={`${P}/stage-${s.n}.svg`} size={22} />
                </span>
                <span className="rounded-[13px] bg-[#ede8fa] px-[9px] py-[5px] text-[13px] font-semibold leading-4" style={{ color: PURPLE }}>
                  Step {s.n}
                </span>
              </div>
              <h3 className="font-display text-[20px] font-bold leading-[26px] tracking-[-0.3px] text-ink">{s.title}</h3>
              <p className="text-pretty text-[15px] leading-[22.5px] text-secondary">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Models ---------------------------------- */

const models = [
  { n: 1, title: "Fixed-scope projects", body: "A clear scope, timeline and fee agreed after a discovery call." },
  { n: 2, title: "Monthly product team", body: "Design, engineering and AI on a monthly plan, for products that keep evolving." },
  { n: 3, title: "Founder-led", body: "Every project is led by the founder. Specialist engineers join for larger builds." },
  { n: 4, title: "You own everything", body: "Code, designs, data and accounts are yours from day one." },
];

export function Models() {
  return (
    <section className="px-5 pb-[64px] pt-[64px] md:pb-[120px] md:pt-[112px]">
      <div className="mx-auto grid max-w-[1120px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {models.map((m) => (
          <div key={m.n} className={`${cardBase} flex flex-col gap-3 px-[28px] pb-[27px] pt-[27px]`}>
            <span className="flex size-[46px] items-center justify-center rounded-[12px] bg-peach-50">
              <Icon src={`${P}/model-${m.n}.svg`} size={22} />
            </span>
            <h3 className="font-display text-[20px] font-bold leading-[26px] tracking-[-0.3px] text-ink">{m.title}</h3>
            <p className="text-pretty text-[15px] leading-[22.5px] text-secondary">{m.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------------- CTA ----------------------------------- */

function Deco({ src, size, rotate, className }: { src: string; size: number; rotate: number; className: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute hidden xl:block ${className}`}
      style={{ width: size, height: size, transform: `rotate(${rotate}deg)` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="size-full" />
    </div>
  );
}

export function StudioCta() {
  return (
    <section
      id="start"
      className="relative overflow-hidden bg-gradient-to-b from-[#faf9f6] via-[#d4e7e9] via-[38%] to-olive px-5 pb-[64px] pt-[80px] md:pb-[160px]"
    >
      <Deco src={`${P}/cta-ring.svg`} size={140} rotate={-18} className="left-[68px] top-[56px]" />
      <Deco src={`${P}/sphere.svg`} size={110} rotate={0} className="right-[100px] top-[50px]" />
      <Deco src={`${P}/cta-pill.svg`} size={140} rotate={-24} className="left-[150px] top-[340px]" />
      <Deco src={`${P}/cta-clover.svg`} size={120} rotate={12} className="right-[110px] top-[375px]" />

      <div className="relative mx-auto flex max-w-[620px] flex-col items-start gap-[26px] text-left md:items-center md:text-center">
        <div className="flex flex-col items-start gap-[9px] md:items-center">
          <h2 className={`${h2Cls} mt-10`}>Have something to build?</h2>
          <p className="max-w-[561px] text-[18px] leading-[27.9px] text-secondary">
            Tell us what you need. We’ll come back with a scope, a timeline and how it will help you win customers.
          </p>
        </div>
        <div className="flex flex-col items-start gap-[18px] md:items-center">
          <Link
            href={site.auditHref}
            className="btn-dark inline-flex items-center justify-center gap-[9px] whitespace-nowrap rounded-[16px] px-[26px] py-[19px] text-[18px] leading-none"
            style={{
              background: PURPLE,
              boxShadow:
                "0 8px 9px rgba(73,33,186,0.45), inset 0 -3px 3px rgba(0,0,0,0.35), inset 0 22px 26px rgba(255,255,255,0.2), inset 0 1.5px 0 rgba(255,255,255,0.4)",
            }}
          >
            Start a project
            <Icon src={`${P}/arrow-white.svg`} size={18} />
          </Link>
          <div className="flex flex-col items-start gap-3 text-[14px] leading-[17px] md:flex-row md:items-center md:gap-[17px]">
            <span className="flex items-center gap-[6px] text-secondary">
              <Icon src={`${P}/check-small.svg`} size={16} />
              Free discovery call, no obligation
            </span>
            <Link href="/services" className="font-semibold text-ink underline">
              or see growth services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
