import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { site } from "../../site";
import { Eyebrow, container } from "../../components/ui";

const paras = [
  "I work where performance marketing, product design and AI meet. I look at an ad account the way a product team looks at a funnel: where people drop off, what they need to see, and what it really costs to win each customer.",
  "I kept seeing the same pattern: brands paying more every quarter for each new customer, while tracking, creative and campaigns sat with different people who rarely talked. CACwise puts all three in one team, with one number to watch.",
  "CACwise is founder-led on purpose. We take a handful of brands at a time, and I lead every account personally.",
];

const hasPhoto = fs.existsSync(path.join(process.cwd(), "public/img/about/founder.jpg"));

export default function Founder() {
  return (
    <section className={`${container} pt-[72px] md:pt-[112px]`}>
      <div className="flex flex-col gap-[40px] md:flex-row md:items-start md:gap-[40px] lg:gap-[48px]">
        <div className="relative flex h-[360px] w-full shrink-0 items-center justify-center overflow-hidden rounded-[28px] bg-[#e9e5dd] md:h-auto md:w-[300px] md:self-stretch lg:mt-[17px] lg:h-[475px] lg:self-start lg:w-[380px]">
          {hasPhoto ? (
            <Image src="/img/about/founder.jpg" alt="Arti Mahto, founder of CACwise" fill sizes="(min-width: 1024px) 380px, 100vw" className="object-cover object-[50%_22%]" priority />
          ) : (
            <span aria-hidden className="font-display text-[96px] font-extrabold tracking-[-4px] text-ink/15">AM</span>
          )}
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
          {site.founderLinkedin && (
            <Link
              href={site.founderLinkedin}
              className="btn-light inline-flex rounded-[16px] px-[25.5px] pb-[18px] pt-[17px] text-[16px] leading-none"
              style={{ fontWeight: 500 }}
            >
              Connect on LinkedIn
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
