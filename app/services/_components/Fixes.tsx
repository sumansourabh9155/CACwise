import { Eyebrow, SectionHead, container } from "../../components/ui";

type Tone = "peach" | "ok" | "sand";
const toneCls: Record<Tone, string> = {
  peach: "bg-[#ffede5] text-[#a8361a]",
  ok: "bg-success-bg text-success-text",
  sand: "bg-sand text-[#4a463f]",
};

function Pill({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return (
    <span className={`shrink-0 rounded-[11.5px] px-[9px] py-[4px] text-[12px] font-semibold leading-[normal] ${toneCls[tone]}`}>
      {children}
    </span>
  );
}

type Fix = {
  icon: string;
  label: string;
  title: string;
  text: string;
  bullets: string[];
  mock: { title: string; tag: [Tone, string]; rows: [string, Tone, string][] };
  flip?: boolean;
  grid: "a" | "b";
};

const fixes: Fix[] = [
  {
    icon: "fix-link",
    label: "01 · Capture",
    title: "Every sale counted",
    text: "If Meta and Google can’t see your sales, they optimise toward the wrong people. We fix that first, in week 2.",
    bullets: [
      "Meta Pixel + Conversions API, deduplicated",
      "Google Enhanced Conversions + GA4",
      "Clean UTM rules for every campaign",
      "Offline or CRM conversion uploads where it helps",
    ],
    mock: {
      title: "Tracking health",
      tag: ["peach", "Week 2"],
      rows: [
        ["Meta Pixel + Conversions API", "ok", "Live"],
        ["Google Enhanced Conversions", "ok", "Live"],
        ["Purchase deduplication", "ok", "Fixed"],
        ["UTM naming rules", "ok", "Live"],
      ],
    },
    grid: "a",
  },
  {
    icon: "fix-grid",
    label: "02 · Creative",
    title: "Fresh ads every week",
    text: "Meta now matches ads to people by reading the creative itself. Variety is the lever, so we ship distinct ideas, not five versions of one.",
    bullets: [
      "A weekly creative sprint: brief, produce, launch",
      "Statics, edited UGC and creator videos",
      "Each test built around one new idea or angle",
      "Winners scaled, losers paused every Monday",
    ],
    mock: {
      title: "This week’s creative sprint",
      tag: ["peach", "Every week"],
      rows: [
        ["UGC · founder story", "ok", "Winner"],
        ["Static · before / after", "peach", "Testing"],
        ["Creator video · unboxing", "peach", "Testing"],
        ["Static · offer bundle", "sand", "Paused"],
      ],
    },
    flip: true,
    grid: "b",
  },
  {
    icon: "fix-target",
    label: "03 · Campaigns",
    title: "Budget that can scale",
    text: "Dozens of tiny ad sets never get enough data to learn. We consolidate into a few broad campaigns that can take more spend.",
    bullets: [
      "Simple, consolidated account structure",
      "Broad targeting, led by creative",
      "Google Search for high-intent demand",
      "Budget moved to winners against your break-even CAC",
    ],
    mock: {
      title: "Account structure",
      tag: ["peach", "Consolidated"],
      rows: [
        ["Prospecting · broad", "ok", "Scaling"],
        ["Advantage+ campaigns", "ok", "Scaling"],
        ["Google Search · brand + category", "sand", "Steady"],
        ["Retargeting · 30 days", "sand", "Steady"],
      ],
    },
    grid: "b",
  },
  {
    icon: "fix-layout",
    label: "04 · Conversion",
    title: "More orders per click",
    text: "More than half of mobile visits are abandoned when a page takes over 3 seconds. Faster pages and tested offers turn more paid clicks into customers.",
    bullets: [
      "Landing page recommendations from day one",
      "Page speed fixes for mobile",
      "A/B tests on headlines, offers and layouts",
      "Email and WhatsApp follow-up reviewed",
    ],
    mock: {
      title: "Conversion tests",
      tag: ["peach", "CRO"],
      rows: [
        ["Hero headline test", "peach", "Running"],
        ["Offer landing page", "peach", "Running"],
        ["Mobile page speed fix", "ok", "Shipped"],
        ["Checkout trust badges", "sand", "Queued"],
      ],
    },
    flip: true,
    grid: "b",
  },
];

function Panel({ fix }: { fix: Fix }) {
  const { mock } = fix;
  return (
    <div
      className="relative hidden min-h-[320px] flex-1 items-center justify-center overflow-hidden bg-surface-muted px-5 py-12 sm:flex sm:px-10 lg:min-h-0 lg:flex-none lg:basis-[45%] lg:self-stretch xl:basis-[537px]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 160px 140px at 100% 0%, rgba(255,77,0,0.12), rgba(255,77,0,0)), radial-gradient(ellipse 170px 140px at 0% 100%, rgba(212,231,233,0.9), rgba(212,231,233,0))",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/img/services/grid-${fix.grid}.svg`} alt="" aria-hidden className="pointer-events-none absolute inset-0 size-full object-cover opacity-80" />
      <div className="relative flex w-full max-w-[457px] flex-col gap-[12px] rounded-[18px] bg-white p-[22px] shadow-[0_24px_30px_rgba(23,23,23,0.16)]">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[15px] font-semibold text-ink">{mock.title}</p>
          <Pill tone={mock.tag[0]}>{mock.tag[1]}</Pill>
        </div>
        {mock.rows.map(([name, tone, tag]) => (
          <div key={name} className="flex h-[49px] items-center justify-between gap-3 rounded-[12px] border border-[#f0ede7] px-[15px]">
            <p className="text-[14px] text-ink">{name}</p>
            <Pill tone={tone}>{tag}</Pill>
          </div>
        ))}
      </div>
    </div>
  );
}

function Copy({ fix }: { fix: Fix }) {
  return (
    <div className="flex flex-1 flex-col gap-[28px] px-6 py-8 sm:px-10 sm:py-10 lg:px-10 lg:py-12 xl:px-[51px]">
      <div className="flex flex-col gap-[16px]">
        <span className="flex size-[46px] items-center justify-center rounded-[12px] bg-peach-50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/img/services/${fix.icon}.svg`} alt="" className="size-[22px]" />
        </span>
        <Eyebrow>{fix.label}</Eyebrow>
      </div>
      <div className="flex max-w-[480px] flex-col gap-[16px]">
        <h3 className="font-display text-[34px] font-extrabold leading-[1.06] tracking-[-1.1px] text-ink md:text-[44px] md:leading-[46.6px] md:tracking-[-1.3px]">
          {fix.title}
        </h3>
        <p className="text-[16px] leading-[1.55] text-secondary md:text-[17px] md:leading-[26.4px]">{fix.text}</p>
        <ul className="flex flex-col gap-[9.5px]">
          {fix.bullets.map((b) => (
            <li key={b} className="flex items-start gap-[10px] text-[15px] leading-[22.5px] text-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/services/check.svg" alt="" className="mt-[2px] size-[18px] shrink-0" />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Stripe() {
  return (
    <div
      aria-hidden
      className="h-[40px] border-x border-line md:h-[56px]"
      style={{
        backgroundImage: "repeating-linear-gradient(90deg, #e6e4de 0 1px, transparent 1px 9px)",
      }}
    />
  );
}

export default function Fixes() {
  return (
    <section className={`${container} pt-[72px] md:pt-[112px]`}>
      <div className="flex justify-start [&_h2]:[text-wrap:balance] max-sm:[&>div]:items-start max-sm:[&>div]:text-left sm:justify-center">
        <SectionHead
          eyebrow="The core service"
          title="Four fixes, run every week"
          lead="We call it the 4C system. Each part closes one of the leaks that push CAC up."
        />
      </div>
      <div className="mt-[44px] flex flex-col">
        {fixes.map((f, i) => (
          <div key={f.label}>
            {i > 0 && <Stripe />}
            <div
              className={`flex flex-col overflow-hidden border border-[#eae5dd] bg-white lg:min-h-[462px] lg:flex-row lg:items-stretch ${
                f.flip ? "lg:flex-row-reverse" : ""
              }`}
            >
              <Copy fix={f} />
              <Panel fix={f} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
