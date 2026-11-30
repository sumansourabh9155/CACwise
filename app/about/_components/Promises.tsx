import { SectionHead, container } from "../../components/ui";

const cards = [
  { big: "30 days", title: "Every creative delivered", body: "At least 12 new creatives a month, as agreed in your plan. Not live within 30 days? Month one is free.", bg: "bg-navy", t: "text-white", b: "text-navy-muted", c: "" },
  { big: "Fridays", title: "An update every week", body: "Results, what we learned and what we test next, in 3 minutes.", bg: "bg-lavender", t: "text-[#1e0f55]", b: "text-[#3a2a78]", c: "" },
  { big: "100%", title: "Your accounts, your data", body: "We work inside your own accounts. Ad spend never passes through us.", bg: "bg-peach", t: "text-[#3a1606]", b: "text-[#5a2a12]", c: "" },
  { big: "3 months", title: "Then leave any month", body: "A 3-month minimum to test properly, then month to month.", bg: "bg-olive", t: "text-[#2d2f0a]", b: "text-[#4a4d17]", c: "" },
];

export default function Promises() {
  return (
    <section className={`${container} flex flex-col items-center gap-[32px] pt-[72px] md:gap-[44px] md:pt-[112px]`}>
      <div className="flex w-full flex-col items-center max-md:items-stretch max-md:[&>div]:!items-start max-md:[&>div]:!text-left max-md:[&>div]:!max-w-none [&_h2]:text-balance [&_p]:text-pretty">
        <SectionHead
        eyebrow="What we commit to"
        title="Four promises you can hold us to"
        lead="Written into every plan, so you know exactly what you’re getting."
      />
      </div>
      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div
            key={c.big}
            className={`relative flex min-h-[232px] lg:min-h-[319px] flex-col justify-between gap-[40px] overflow-hidden rounded-[20px] p-[28px] shadow-[0_18px_44px_-14px_rgba(32,28,24,0.2),0_2px_4px_rgba(32,28,24,0.04)] ${c.bg}`}
          >
            <div className="pointer-events-none absolute inset-0 bg-[#808080] opacity-[0.29] mix-blend-soft-light" />
            <div className={`relative flex flex-col gap-[9px] ${c.t}`}>
              <p className="font-display text-[44px] font-extrabold leading-[46.6px] tracking-[-1.3px]">{c.big}</p>
              <p className="font-display text-[24px] font-bold leading-[27.6px] tracking-[-0.5px]">{c.title}</p>
            </div>
            <p className={`relative text-[15px] leading-[22.5px] ${c.b}`}>{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
