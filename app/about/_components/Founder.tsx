import Link from "next/link";
import { Eyebrow, container } from "../../components/ui";

const paras = [
  "I work where performance marketing, product design and AI meet. I look at an ad account the way a product team looks at a funnel: where people drop off, what they need to see, and what it really costs to win each customer.",
  "I kept seeing the same pattern: brands paying more every quarter for each new customer, while tracking, creative and campaigns sat with different people who rarely talked. CACwise puts all three in one team, with one number to watch.",
  "CACwise is founder-led on purpose. We take a handful of brands at a time, and I lead every account personally.",
];

export default function Founder() {
  return (
    <section className={`${container} pt-[72px] md:pt-[112px]`}>
      <div className="flex flex-col gap-[40px] md:flex-row md:items-start md:gap-[48px]">
        <div className="flex h-[360px] w-full shrink-0 items-center justify-center rounded-[28px] bg-[#e9e5dd] md:mt-[17px] md:h-[475px] md:w-[380px]">
          <span className="text-[14px] font-medium text-muted">Add photo</span>
        </div>
        <div className="flex flex-col items-start gap-[28px]">
          <div className="flex flex-col gap-[26px]">
            <Eyebrow>The founder</Eyebrow>
            <h2 className="font-display text-[34px] font-extrabold leading-[1.06] tracking-[-1.3px] text-ink md:text-[44px] md:leading-[46.6px]">
              Hi, I’m Arti Mahto.
            </h2>
          </div>
          <div className="flex flex-col gap-[16px] text-[16px] leading-[1.55] text-secondary md:text-[17px] md:leading-[26.4px]">
            {paras.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p>
              Alongside growth, <span className="text-ink">CACwise Studio</span> designs and builds websites, apps, platforms and AI tools. Every project faces the same test: will it help you win customers for less?
            </p>
          </div>
          <Link
            href="#"
            className="btn-light inline-flex rounded-[16px] px-[25.5px] pb-[18px] pt-[17px] text-[16px] leading-none"
            style={{ fontWeight: 500 }}
          >
            Connect on LinkedIn
          </Link>
        </div>
      </div>
    </section>
  );
}
