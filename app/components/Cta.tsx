import { offer } from "../site";
import { CheckCircle } from "./icons";
import { AuditButton } from "./ui";

function Deco({ src, size, rotate, className }: { src: string; size: number; rotate: number; className: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute ${className}`}
      style={{ width: size, height: size, transform: `rotate(${rotate}deg)` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="size-full" style={{ animation: `float ${5 + (size % 3)}s ease-in-out infinite` }} />
    </div>
  );
}

export default function Cta() {
  return (
    <section className="relative mt-[88px] overflow-hidden bg-gradient-to-b from-[#faf9f6] via-[#d4e7e9] via-[38%] to-olive px-5 pb-[160px] pt-[80px] md:mt-[132px]">
      <Deco src="/img/cta-ring.svg" size={140} rotate={-18} className="left-[68px] top-[56px] hidden md:block" />
      <Deco src="/img/cta-sphere.svg" size={110} rotate={0} className="right-[100px] top-[50px] hidden md:block" />
      <Deco src="/img/cta-pill.svg" size={140} rotate={-24} className="left-[150px] top-[370px] hidden md:block" />
      <Deco src="/img/cta-clover.svg" size={120} rotate={12} className="right-[110px] top-[405px] hidden md:block" />

      <div className="relative mx-auto flex max-w-[620px] flex-col items-center gap-[26px] text-center">
        <div className="flex flex-col items-center gap-[9px]">
          <h2 className="h2 mt-10">Ready to get CACwise?</h2>
          <p className="max-w-[561px] text-[18px] leading-[27.9px] text-secondary">
            Find where your ad money is leaking: a free 20-point audit of your ads, tracking and landing page, plus 3 ad concepts. Yours to keep, even if you don’t hire us.
          </p>
        </div>
        <div className="flex flex-col items-center gap-[18px]">
          <AuditButton arrow className="px-[26px] py-[19px] text-[18px] leading-none">
            Get my free audit
          </AuditButton>
          <p className="flex items-center gap-[6px] text-[14px] text-secondary">
            <CheckCircle size={16} fill="#22c55e" />{offer.spotsText}
          </p>
        </div>
      </div>
    </section>
  );
}
