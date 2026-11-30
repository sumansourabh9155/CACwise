import { Eyebrow, container } from "../../components/ui";

type Plan = {
  tag: string;
  tagClass: string;
  title: string;
  steps: [string, string][];
};

const plans: Plan[] = [
  {
    tag: "GROWTH",
    tagClass: "bg-peach-50 text-brand-hover",
    title: "You asked for an audit",
    steps: [
      ["Today: confirmation", "A message from a real person confirming your slot."],
      ["Before the call: our homework", "We review your live ads, site speed and landing pages."],
      ["On the call: audit + 3 concepts", "20 checks with fixes, and 3 ad ideas you can run either way."],
    ],
  },
  {
    tag: "STUDIO",
    tagClass: "bg-[#ede8fa] text-[#4921ba]",
    title: "You asked about a build",
    steps: [
      ["Today: confirmation", "A message from a real person confirming your slot."],
      ["On the call: goals and users", "What you’re building, who it’s for, and how it will win customers."],
      ["Within days: written scope", "Scope, timeline and fee in writing, before you commit."],
    ],
  },
];

export default function NextSteps() {
  return (
    <section className="pt-16 lg:pt-[112px]">
      <div className={container}>
        <div className="flex flex-col items-center gap-[15px] text-center">
          <Eyebrow>What happens next</Eyebrow>
          <h2 className="h2">Your next three steps</h2>
        </div>
        <div className="mt-11 grid gap-4 md:grid-cols-2">
          {plans.map((p) => (
            <div key={p.tag} className="card-shadow flex flex-col gap-[14px] rounded-[20px] border border-line bg-white p-[28px] sm:p-[31px]">
              <div className="flex flex-col gap-3">
                <span
                  className={`w-fit rounded-[11.5px] px-[10px] py-[4px] text-[12px] font-bold tracking-[1px] ${p.tagClass}`}
                >
                  {p.tag}
                </span>
                <h3 className="font-display text-[20px] font-bold leading-[26px] tracking-[-0.3px] text-ink">
                  {p.title}
                </h3>
              </div>
              <ol className="flex flex-col gap-[14px]">
                {p.steps.map(([t, d], i) => (
                  <li key={t} className="flex items-start gap-3">
                    <span className="flex size-[30px] shrink-0 items-center justify-center rounded-full bg-ink text-[13px] font-bold text-white">
                      {i + 1}
                    </span>
                    <div className="flex flex-col gap-[3px]">
                      <p className="text-[16px] font-semibold text-ink">{t}</p>
                      <p className="text-[14.5px] leading-[21px] text-secondary">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
