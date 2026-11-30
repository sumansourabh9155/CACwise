import { SectionHead, container } from "../../components/ui";

const rules = [
  { icon: "rule-1", title: "Revenue over vanity metrics", body: "We report blended MER, new-customer CAC and contribution margin. Reach and CTR stay in the appendix." },
  { icon: "rule-2", title: "Creative is the lever", body: "Ad platforms now target by reading the ad itself. The team with more distinct ideas wins." },
  { icon: "rule-3", title: "You own everything", body: "Your ad accounts, pixels, data and creatives stay yours. Ad spend never passes through us." },
  { icon: "rule-4", title: "Guarantee the work, not luck", body: "We promise what we control: creative delivered on time and a weekly update. Never a ROAS number we haven’t earned." },
];

export default function Rules() {
  return (
    <section className={`${container} flex flex-col items-center gap-[32px] pt-[72px] md:gap-[44px] md:pt-[112px]`}>
      <div className="flex w-full flex-col items-center max-md:items-stretch max-md:[&>div]:!items-start max-md:[&>div]:!text-left max-md:[&>div]:!max-w-none [&_h2]:text-balance [&_p]:text-pretty">
        <SectionHead eyebrow="What we believe" title="Four rules we run every account by" />
      </div>
      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {rules.map((r) => (
          <div key={r.title} className="card-shadow flex min-h-[288px] flex-col sm:min-h-0 lg:min-h-[288px] gap-[12px] rounded-[20px] border border-line bg-white p-[27px]">
            <div className="relative size-[46px] shrink-0 rounded-[12px] bg-peach-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/img/about/${r.icon}.svg`} alt="" className="absolute left-[12px] top-[12px] size-[22px]" />
            </div>
            <h3 className="font-display text-[20px] font-bold leading-[26px] tracking-[-0.3px] text-ink">{r.title}</h3>
            <p className="text-[15px] leading-[22.5px] text-secondary">{r.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
