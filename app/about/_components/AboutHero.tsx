import Header from "../../components/Header";
import { Eyebrow } from "../../components/ui";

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

export default function AboutHero() {
  return (
    <section
      className="relative overflow-hidden px-3 pb-[96px] pt-4 sm:px-5 md:pb-[134px]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 12% 7% at 0% 100%, rgba(213,213,145,0.95), rgba(213,213,145,0) 100%), radial-gradient(ellipse 14% 7% at 100% 100%, rgba(196,201,110,0.85), rgba(196,201,110,0) 100%), radial-gradient(ellipse 25% 8% at 50% 0%, rgba(212,231,233,0.75), rgba(212,231,233,0) 100%)",
      }}
    >
      <div className="relative z-10">
        <Header active="About" />
      </div>
      <Deco src="/img/about/hero-ring.svg" size={160} rotate={-20} className="-left-[40px] top-[140px] hidden md:block" />
      <Deco src="/img/about/hero-clover.svg" size={180} rotate={14} className="-right-[30px] bottom-[20px] hidden md:block" />
      <Deco src="/img/about/hero-pill.svg" size={150} rotate={-28} className="bottom-[40px] left-[40px] hidden md:block" />
      <Deco src="/img/about/hero-sphere.svg" size={110} rotate={0} className="right-[40px] top-[100px] hidden lg:block" />

      <div className="relative mx-auto mt-[52px] flex max-w-[901px] flex-col items-center gap-[24px] text-center md:mt-[72px]">
        <Eyebrow>About CACwise</Eyebrow>
        <h1 className="font-display text-[44px] font-extrabold leading-[1.02] tracking-[-1.6px] text-ink sm:text-[64px] sm:tracking-[-2.2px] md:text-[80px] md:tracking-[-2.8px]">
          We make every new customer cheaper to win.
        </h1>
        <p className="max-w-[661px] text-[16px] leading-[1.55] text-secondary sm:text-[19px] sm:leading-[29.4px]">
          CAC is customer acquisition cost. Wise is how we spend it. The name is the whole promise: bring that number down while you grow.
        </p>
      </div>
    </section>
  );
}
