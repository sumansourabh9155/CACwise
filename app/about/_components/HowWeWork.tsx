import { SectionHead, container } from "../../components/ui";

const rows = [
  ["Monday", "Account review", "Spend, CAC, MER, creative winners and losers. We set the week’s tests."],
  ["Tue – Thu", "Creative sprint", "Brief, produce and launch new concepts. Landing page tests go live."],
  ["Friday", "Your update", "A 3-minute video or WhatsApp note: results, what we learned, next week."],
  ["Monthly", "Strategy call", "A one-page report on revenue, CAC and next month’s plan."],
  ["Quarterly", "Business review", "What to scale, which new channels to test, and whether scope should change."],
];

export default function HowWeWork() {
  return (
    <section className={`${container} flex flex-col items-center gap-[32px] pt-[72px] md:gap-[44px] md:pt-[112px]`}>
      <div className="flex w-full flex-col items-center max-md:items-stretch max-md:[&>div]:!items-start max-md:[&>div]:!text-left max-md:[&>div]:!max-w-none [&_h2]:text-balance [&_p]:text-pretty">
        <SectionHead eyebrow="How we work" title="A rhythm you can set your watch by" />
      </div>
      <div className="flex w-full flex-col gap-[10px]">
        {rows.map(([when, what, desc]) => (
          <div
            key={when}
            className="grid grid-cols-2 items-baseline gap-x-4 gap-y-1 rounded-[18px] border border-line bg-white px-[24px] py-[20px] md:grid-cols-[170px_190px_1fr] md:gap-x-[24px]"
          >
            <p className="font-display text-[18px] font-bold leading-[24px] text-[#c2410c]">{when}</p>
            <p className="text-right text-[17px] font-semibold leading-[24px] text-ink md:text-left">{what}</p>
            <p className="col-span-2 text-[15px] leading-[22.5px] text-secondary md:col-span-1">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
