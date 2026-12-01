import { LeakFour, LeakOne, LeakThree, LeakTwo } from "./LeakArt";
import {
  CalendarCheckIcon,
  CheckCircle,
  InstagramIcon,
  KeyIcon,
  LayoutIcon,
  LogInIcon,
  PaletteIcon,
  SearchIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  TrendingUpIcon,
  WrenchIcon,
  XCircle,
} from "./icons";
import { offer } from "../site";
import CurrentMonth from "./CurrentMonth";
import { AuditButton, container, Eyebrow, SectionHead } from "./ui";

const cardBase =
  "lift rounded-[20px] border border-[rgba(18,18,18,0.04)] bg-white shadow-[0_18px_22px_-10px_rgba(32,28,24,0.2),0_2px_2px_rgba(32,28,24,0.04)]";

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="whitespace-nowrap rounded-full border border-[#e2ded6] bg-white px-[14px] py-[7px] text-[14px] leading-[1.15] text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:text-brand">
      {children}
    </span>
  );
}

/* ─────────── Sound familiar ─────────── */
const leaks = [
  { n: "01", title: "Meta can’t see all your sales", body: "Without Conversions API, some orders never reach Meta. It then learns from the wrong buyers.", Art: LeakOne },
  { n: "02", title: "Your ads look the same", body: "Meta’s Andromeda system groups look-alike ads and shows fewer of them. Five versions of one idea act like one ad.", Art: LeakTwo },
  { n: "03", title: "Budget is spread too thin", body: "Dozens of small ad sets each get too little data to learn, so none of them can scale.", Art: LeakThree },
  { n: "04", title: "The page loses the click", body: "More than half of mobile visits are abandoned when a page takes over 3 seconds to load (Google research). You paid for each one.", Art: LeakFour },
];

export function SoundFamiliar() {
  return (
    <section className={`${container} flex flex-col items-center gap-[44px] pt-[88px] md:pt-[132px]`}>
      <SectionHead
        eyebrow="Sound familiar?"
        title="More ad spend, fewer new customers"
        lead="Customer acquisition costs have been climbing for years. When your CAC rises, the cause is usually one of four leaks."
      />
      <div className="grid w-full grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
        {leaks.map(({ n, title, body, Art }) => (
          <article key={n} className={`${cardBase} flex flex-col lg:min-h-[360px] gap-[12px] px-[26px] pb-[27px] pt-[27px]`}>
            <div className="overflow-hidden rounded-[14px]">
              <Art />
            </div>
            <h3 className="text-[19px] font-semibold tracking-[-0.2px] text-ink">
              {title}
            </h3>
            <p className="text-[15px] leading-[22.5px] text-body">{body}</p>
          </article>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <p className="text-[14px] text-muted">Plus:</p>
        <div className="flex flex-wrap justify-center gap-2">
          {["SEO + AI search", "LinkedIn Ads for B2B", "Email + WhatsApp flows", "Landing pages + CRO", "Growth dashboards"].map((t) => (
            <Pill key={t}>{t}</Pill>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── Three steps ─────────── */
const steps = [
  { tag: "Week 1", title: "1. Audit", body: "We review your ad accounts, tracking, creatives, landing pages and margins, then agree your break-even CAC.", Icon: SearchIcon },
  { tag: "Weeks 2–6", title: "2. Fix and test", body: "Tracking fixed in week 2. New creative every week. Campaigns merged into a few that can take more budget.", Icon: WrenchIcon },
  { tag: "Months 2–3", title: "3. Scale", body: "Budget moves to the winning ads while new-customer CAC stays under your break-even line.", Icon: TrendingUpIcon },
];

export function ThreeSteps() {
  return (
    <section className={`${container} flex flex-col items-center gap-[40px] pt-[88px] md:pt-[128px]`}>
      <h2 className="h2 w-full text-left md:text-center">Three steps from audit to scale</h2>
      <div className="hidden w-full flex-col gap-[10px] md:flex">
        <div className="flex h-[12px] gap-[6px]">
          <span className="w-[7%] rounded-[6px] bg-ink" />
          <span className="w-[35.4%] rounded-[6px] bg-gradient-to-r from-brand to-[#ff9a6b]" />
          <span
            className="flex-1 rounded-[6px]"
            style={{ backgroundImage: "repeating-linear-gradient(90deg,#ece6da 0 14px,transparent 14px 20px)" }}
          />
        </div>
        <div className="relative h-[16px] text-[13px] text-subtle">
          <span className="absolute left-0">Wk 1</span>
          <span className="absolute left-[7.6%]">Weeks 2–6</span>
          <span className="absolute left-[43.5%]">Months 2–3</span>
        </div>
      </div>
      <div className="grid w-full grid-cols-1 gap-[14px] md:grid-cols-3">
        {steps.map(({ tag, title, body, Icon }) => (
          <article key={title} className={`${cardBase} flex flex-col md:min-h-[213px] gap-[10px] p-[25px]`}>
            <div className="flex items-center justify-between">
              <span className="flex size-[48px] items-center justify-center rounded-[14px] bg-ink text-white">
                <Icon size={24} />
              </span>
              <span className="rounded-[13px] bg-peach-50 px-[10px] py-[5px] text-[13px] font-semibold text-brand">{tag}</span>
            </div>
            <h3 className="mt-[2px] font-display text-[20px] font-bold leading-[26px] tracking-[-0.3px] text-ink">{title}</h3>
            <p className="text-[15px] leading-[22.5px] text-body">{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ─────────── Four promises ─────────── */
const promises = [
  { title: "Every creative in 30 days", body: "At least 8 new creatives a month, as agreed in your plan. If month one’s creatives aren’t live within 30 days, month one is free.", Icon: ShieldCheckIcon, card: "bg-navy", t: "text-white", b: "text-navy-muted", icon: "bg-white/35 text-white" },
  { title: "An update every Friday", body: "A 3-minute video or WhatsApp note: results, what we learned, what we test next.", Icon: CalendarCheckIcon, card: "bg-lavender", t: "text-[#1e0f55]", b: "text-[#3a2a78]", icon: "bg-white/35 text-[#1e0f55]" },
  { title: "Your accounts, your data", body: "We work inside your own Meta, Google and store accounts. Ad spend never passes through us.", Icon: KeyIcon, card: "bg-peach", t: "text-[#3a1606]", b: "text-[#5a2a12]", icon: "bg-white/35 text-[#3a1606]" },
  { title: "Leave any month after three", body: "A 3-month minimum to test properly, then month to month. No long lock-ins.", Icon: LogInIcon, card: "bg-olive", t: "text-[#2d2f0a]", b: "text-[#4a4d17]", icon: "bg-white/35 text-[#2d2f0a]" },
];

export function FourPromises() {
  return (
    <section className={`${container} flex flex-col items-center gap-[40px] pt-[88px] md:pt-[132px]`}>
      <SectionHead
        eyebrow="What we commit to"
        title="Four promises you can hold us to"
      />
      <div className="grid w-full grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
        {promises.map(({ title, body, Icon, card, t, b, icon }) => (
          <article key={title} className={`${card} flex flex-col gap-[14px] rounded-[20px] px-[26px] pb-[27px] pt-[27px]`}>
            <span className={`flex size-[44px] items-center justify-center rounded-[12px] ${icon}`}>
              <Icon size={22} />
            </span>
            <div className="flex flex-col gap-[10px]">
              <h3 className={`text-[19px] font-semibold tracking-[-0.2px] ${t}`}>{title}</h3>
              <p className={`text-[15px] leading-[22.5px] ${b}`}>{body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ─────────── Fit / not a fit ─────────── */
export function FitNotAFit() {
  const fit = [
    "You spend $2,000+ a month on Meta or Google ads",
    "Your margins or repeat customers can pay for growth",
    "You sell online or win customers through ads, in any category",
    "You want profitable revenue, not ROAS screenshots",
  ];
  const notFit = [
    "You spend under $2,000 a month on ads",
    "Margins are too thin to survive a 2.5x ROAS",
    "You want guaranteed ROAS before we’ve seen your data",
    "You want us to own results without access to your accounts",
  ];
  return (
    <section className={`${container} grid grid-cols-1 gap-4 pt-[88px] md:pt-[128px] lg:grid-cols-[552px_1fr]`}>
      <div className="rounded-[24px] border border-[rgba(18,18,18,0.04)] bg-white px-9 py-[37px] shadow-[0_18px_22px_-10px_rgba(32,28,24,0.2),0_2px_2px_rgba(32,28,24,0.04)]">
        <h3 className="font-display text-[28px] font-extrabold tracking-[-1px] text-ink sm:text-[32px]">You’re a fit if…</h3>
        <ul className="mt-[22px] flex flex-col gap-[18px]">
          {fit.map((t) => (
            <li key={t} className="flex items-start gap-3 text-[16px] leading-[25.6px] text-ink">
              <CheckCircle size={22} className="mt-[1.5px] shrink-0" />
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-[24px] bg-sand px-9 pb-[38px] pt-9">
        <h3 className="font-display text-[28px] font-extrabold tracking-[-1px] text-ink sm:text-[32px]">Not a fit yet if…</h3>
        <ul className="mt-[22px] flex flex-col gap-[18px]">
          {notFit.map((t) => (
            <li key={t} className="flex items-start gap-3 text-[16px] leading-[25.6px] text-body">
              <XCircle size={22} className="mt-[1.5px] shrink-0" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─────────── Give-back programme ─────────── */
export function GiveBackOffer() {
  const included = [
    "Meta + Google ads with 8+ new creatives a month",
    "The founder runs your account personally",
    "Tracking fixed in week two",
    "A Friday update every week and a monthly strategy call",
    `After ${offer.period}, continue month to month or walk away`,
  ];
  const asks = [
    { n: "01", t: "A brand worth backing", b: "A real product, a team that acts on the work, and $2,000+ a month in ad spend." },
    { n: "02", t: "Honest feedback", b: "Tell us what’s working and what isn’t, every month." },
    { n: "03", t: "Your story, if we earn it", b: "A short video and a case study with your numbers, only if you’re happy and you approve it." },
  ];
  return (
    <section className="mx-auto flex w-full max-w-[1160px] flex-col items-center gap-[40px] px-5 pt-[88px] md:pt-[132px] xl:px-0">
      <SectionHead
        eyebrow={<>CACwise give-back · <CurrentMonth /></>}
        title="Three projects, on us this month"
        lead="We run your ads, ship 8+ new creatives a month and fix your tracking, so every new customer costs less. You only pay your ad spend. This month there are three places."
      />
      <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-[1.0fr_0.92fr]">
        <div className="flex flex-col gap-[26px] rounded-[24px] bg-navy px-6 pb-10 pt-10 sm:px-[39px]">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-[14px]">
              <div className="flex items-center justify-between gap-4">
                <p className="font-display text-[20px] font-bold tracking-[-0.3px] text-white">Give-back project</p>
                <span className="rounded-[12.5px] bg-brand-hover px-[10.6px] py-[5px] text-[12px] font-bold text-white">
                  {offer.spots} places · <CurrentMonth />
                </span>
              </div>
              <p className="font-display text-[32px] font-bold leading-[1.05] tracking-[-1.6px] text-white sm:text-[40px] sm:leading-[42px]">
                No management fee for {offer.period}
              </p>
              <p className="mt-4 text-[16px] text-navy-muted">
                You pay only your ad spend, straight to Meta and Google.
              </p>
            </div>
            <ul className="flex flex-col gap-[19px]">
              {included.map((t) => (
                <li key={t} className="flex items-start gap-[9px] text-[16px] leading-[25.6px] text-white">
                  <CheckCircle size={20} className="mt-[2.5px] shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-start gap-5">
            <AuditButton className="btn-light !shadow-none rounded-[14px] px-[23px] py-[17.5px] text-[17px] leading-none">
              Get my free audit
            </AuditButton>
            <p className="text-[13px] text-navy-muted">Places go to brands that take the free audit first.</p>
          </div>
        </div>
        <div
          className="flex flex-col justify-between gap-10 rounded-[24px] px-6 pb-10 pt-10 sm:px-10"
          style={{
            backgroundColor: "#f4f3ef",
            backgroundImage:
              "radial-gradient(ellipse 200px 243px at 100% 0%, rgba(255,77,0,0.12), rgba(255,77,0,0)), radial-gradient(ellipse 219px 243px at 0% 100%, rgba(212,231,233,0.9), rgba(212,231,233,0))",
          }}
        >
          <div className="flex flex-col gap-5">
            <p className="font-display text-[20px] font-bold tracking-[-0.3px] text-ink">How we choose the three</p>
            {asks.map((a) => (
              <div key={a.n} className="flex items-start gap-[13.5px]">
                <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] bg-peach-50 font-display text-[14px] font-bold text-brand">
                  {a.n}
                </span>
                <div className="flex flex-col gap-[3.3px]">
                  <p className="text-[16px] font-semibold text-ink">{a.t}</p>
                  <p className="text-[15px] leading-[22.5px] text-body">{a.b}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="border-t border-line pt-[19px] text-[14px] text-secondary">
            Three places a month. When they’re filled, next month’s list opens and standard terms apply in between.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────── Also from CACwise ─────────── */
const also = [
  { title: "Landing pages", body: "Pages built for your ad traffic: copy, design and build, then A/B tested.", foot: "Fixes: the page loses the click", Icon: LayoutIcon },
  { title: "Website + store builds", body: "New sites, online stores or revamps with faster pages and a smoother checkout.", foot: "Fixes: slow sites, abandoned carts", Icon: ShoppingBagIcon },
  { title: "Social media content", body: "Organic posts and Reels that also give us fresh ideas to test in ads.", foot: "Feeds: the weekly creative sprint", Icon: InstagramIcon },
  { title: "Ad-ready brand kit", body: "Logo, colours, type and ad templates, so every creative looks like you.", foot: "Feeds: consistent, recognisable ads", Icon: PaletteIcon },
];

export function AlsoFrom() {
  return (
    <section className={`${container} flex flex-col items-center gap-9 pt-[88px] md:pt-[132px]`}>
      <div className="flex max-w-[761px] flex-col items-start gap-[14px] text-left md:items-center md:text-center">
        <Eyebrow>Also from CACwise</Eyebrow>
        <h2 className="h2">Fix the rest of the funnel, with the same team</h2>
        <p className="text-[16px] leading-[1.55] text-body sm:text-[17px] sm:leading-[26.4px]">
          Need more than ads? The same team designs and builds the rest. Each one is scoped on your audit call.
        </p>
      </div>
      <div className="grid w-full grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
        {also.map(({ title, body, foot, Icon }) => (
          <article key={title} className={`${cardBase} flex flex-col lg:min-h-[261px] justify-between gap-6 p-[27px]`}>
            <div className="flex flex-col gap-3">
              <span className="flex size-[46px] items-center justify-center rounded-[13px] bg-peach-50 text-brand">
                <Icon size={22} />
              </span>
              <h3 className="text-[19px] font-semibold tracking-[-0.2px] text-ink">{title}</h3>
              <p className="text-[15px] leading-[22.5px] text-body">{body}</p>
            </div>
            <p className="text-[13px] font-medium text-subtle">{foot}</p>
          </article>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <p className="text-[14px] text-subtle">Also available:</p>
        <div className="flex flex-wrap justify-center gap-2">
          {["Creator videos", "Click-to-WhatsApp automation", "Email + WhatsApp flows", "Apps, platforms + AI"].map((t) => (
            <Pill key={t}>{t}</Pill>
          ))}
        </div>
      </div>
    </section>
  );
}
