import Link from "next/link";
import Header from "../../components/Header";
import { StudioEyebrow } from "./shared";

const checklist = [
  "Analytics + conversion tracking",
  "Fast pages, mobile first",
  "SEO + AI search basics",
  "Key flows tested: sign-up, checkout, lead",
  "90-day growth plan at handover",
];

function Deco({ src, size, rotate, className }: { src: string; size: number; rotate: number; className: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute hidden md:block ${className}`}
      style={{ width: size, height: size, transform: `rotate(${rotate}deg)` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="size-full" />
    </div>
  );
}

export default function StudioHero() {
  return (
    <section
      className="relative overflow-hidden px-3 pb-[60px] pt-4 sm:px-5 lg:pb-[40px]"
      style={{
        backgroundColor: "#faf9f6",
        backgroundImage:
          "radial-gradient(ellipse 14% 22% at 0% 100%, rgba(196,184,226,0.95), rgba(196,184,226,0) 70%), radial-gradient(ellipse 14% 22% at 100% 90%, rgba(91,95,199,0.35), rgba(91,95,199,0) 70%), radial-gradient(ellipse 20% 12% at 50% 0%, rgba(237,232,250,0.9), rgba(237,232,250,0) 75%)",
      }}
    >
      <Deco src="/img/studio/hero-deco-1.svg" size={180} rotate={-16} className="-left-[40px] top-[130px]" />
      <Deco src="/img/studio/hero-deco-2.svg" size={150} rotate={10} className="right-[-10px] top-[95px] xl:right-[10px]" />
      <Deco src="/img/studio/hero-deco-3.svg" size={130} rotate={-10} className="bottom-[20px] left-[50px]" />

      <Header active="Studio" />

      <div className="relative mx-auto mt-[48px] w-full max-w-[1120px] px-2 sm:px-0 lg:mt-[72px]">
        <StudioEyebrow>CACwise Studio · Design, build + AI</StudioEyebrow>
        <div className="mt-[28px] grid items-start gap-10 lg:mt-[37px] lg:grid-cols-[572px_501px] lg:justify-between lg:gap-[47px]">
          <div className="flex flex-col gap-[22px]">
            <h1 className="font-display text-[clamp(44px,12vw,80px)] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink">
              Products built to win customers.
            </h1>
            <p className="max-w-[572px] text-[17px] leading-[1.55] text-secondary sm:text-[19px] sm:leading-[29.4px]">
              Websites, apps, platforms and AI tools, designed and built by the team that runs growth. Everything we
              build launches ready to acquire customers.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="#start"
                className="btn-dark inline-flex items-center justify-center gap-[9px] whitespace-nowrap rounded-[16px] px-[26px] py-[19px] text-[18px] leading-none"
                style={{
                  background: "#4921ba",
                  boxShadow:
                    "0 8px 9px rgba(73,33,186,0.45), inset 0 -3px 3px rgba(0,0,0,0.35), inset 0 22px 26px rgba(255,255,255,0.2), inset 0 1.5px 0 rgba(255,255,255,0.4)",
                }}
              >
                Start a project
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/studio/arrow-white.svg" alt="" width={18} height={18} />
              </Link>
              <Link
                href="/services"
                className="btn-light inline-flex items-center justify-center whitespace-nowrap rounded-[16px] px-[26px] py-[19px] text-[18px] font-medium leading-none"
              >
                See growth services
              </Link>
            </div>
          </div>

          <div className="glass w-full rounded-[28px] p-[18px] sm:p-[25px] lg:mt-[6px]">
            <div className="flex items-center justify-between gap-3 pb-3">
              <p className="text-[15px] font-semibold leading-none text-ink">Launch checklist</p>
              <span className="rounded-[11.5px] bg-[#ede8fa] px-[9px] py-[4px] text-[12px] font-semibold text-[#4921ba]">
                Every build
              </span>
            </div>
            <ul className="flex flex-col gap-3">
              {checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between gap-3 rounded-[14px] bg-white px-[14px] py-[12px] shadow-[0_4px_6px_rgba(18,18,18,0.05)]"
                >
                  <span className="text-[14px] leading-[1.3] text-ink">{item}</span>
                  <span className="shrink-0 rounded-[11.5px] bg-success-bg px-[9px] py-[4px] text-[12px] font-semibold text-success-text">
                    Included
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div aria-hidden className="mt-[30px] hidden lg:block lg:pl-[738px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/studio/sphere.svg" alt="" width={110} height={110} />
        </div>
      </div>
    </section>
  );
}
