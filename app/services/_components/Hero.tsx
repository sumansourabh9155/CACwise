import Header from "../../components/Header";
import { Eyebrow } from "../../components/ui";

const tags = ["Meta Ads", "Google Ads", "YouTube", "LinkedIn Ads", "Server-side tracking", "CRO", "SEO + AI search"];

function Deco({ src, size, rotate, className }: { src: string; size: number; rotate: number; className: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute ${className}`}
      style={{ width: size, height: size, transform: `rotate(${rotate}deg)` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="size-full" />
    </div>
  );
}

export default function ServicesHero() {
  return (
    <section
      className="relative overflow-hidden px-4 pb-[72px] pt-4 md:pb-[110px]"
      style={{
        backgroundColor: "#faf9f6",
        backgroundImage: [
          "radial-gradient(ellipse 423px 397px at 0% 100%, rgba(213,213,145,0.95), rgba(213,213,145,0))",
          "radial-gradient(ellipse 403px 381px at 100% 100%, rgba(196,201,110,0.85), rgba(196,201,110,0))",
          "radial-gradient(ellipse 540px 340px at 50% 0%, rgba(212,231,233,0.75), rgba(212,231,233,0))",
        ].join(","),
      }}
    >
      <Deco src="/img/ring.svg" size={160} rotate={-20} className="left-[-40px] top-[150px] hidden lg:block" />
      <Deco src="/img/sphere.svg" size={110} rotate={0} className="right-[100px] top-[120px] hidden xl:block" />
      <Deco src="/img/clover.svg" size={180} rotate={14} className="right-[-10px] top-[440px] hidden xl:block" />
      <Deco src="/img/cta-pill.svg" size={150} rotate={-28} className="left-[40px] top-[490px] hidden xl:block" />

      <Header active="Growth" />

      <div className="relative mx-auto mt-[56px] flex max-w-[901px] flex-col items-center gap-[24px] md:mt-[72px]">
        <div className="flex flex-col items-center gap-[24px]">
          <Eyebrow>Services</Eyebrow>
          <h1 className="text-center font-display text-[44px] font-extrabold leading-[1.04] tracking-[-1.5px] text-ink sm:text-[64px] md:text-[80px] md:leading-[81.6px] md:tracking-[-2.8px]">
            Everything it takes to lower your CAC.
          </h1>
          <p className="max-w-[661px] text-center text-[17px] leading-[1.55] text-secondary md:text-[19px] md:leading-[29.4px]">
            One team runs your ads, makes your creative and fixes your tracking. You get one weekly update and one number to watch: what each new customer costs.
          </p>
        </div>
        <ul className="flex flex-wrap items-center justify-center gap-2 md:max-w-[780px]">
          {tags.map((t) => (
            <li key={t} className="glass rounded-full px-[15px] py-[9px] text-[14px] font-medium leading-none text-ink">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
