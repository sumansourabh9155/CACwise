/* eslint-disable @next/next/no-img-element */
import Header from "../../components/Header";

const heroBg = [
  "radial-gradient(ellipse 120px 83px at 0% 100%, rgba(213,213,145,0.95), rgba(213,213,145,0) 70%)",
  "radial-gradient(ellipse 115px 80px at 100% 100%, rgba(196,201,110,0.85), rgba(196,201,110,0) 70%)",
  "radial-gradient(ellipse 144px 66px at 50% 0%, rgba(212,231,233,0.75), rgba(212,231,233,0) 75%)",
].join(", ");

function Deco({
  src,
  size,
  rotate = 0,
  className,
}: {
  src: string;
  size: number;
  rotate?: number;
  className: string;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute ${className}`}
      style={{ width: size, height: size, transform: `rotate(${rotate}deg)` }}
    >
      <img src={src} alt="" className="size-full" />
    </div>
  );
}

export default function HeroBooking() {
  return (
    <section className="relative overflow-hidden bg-canvas px-5 pb-[64px] pt-4 lg:pb-[95px] xl:px-[160px]">
      <div aria-hidden className="absolute inset-0" style={{ background: heroBg, backgroundSize: "100% 100%" }} />
      <div aria-hidden className="absolute inset-0 bg-[#808080] opacity-[0.29] mix-blend-soft-light" />

      <Deco src="/img/thank-you/ring.svg" size={160} rotate={-20} className="-left-[40px] top-[150px] hidden xl:block" />
      <Deco src="/img/thank-you/sphere.svg" size={110} className="right-[58px] top-[130px] hidden xl:block" />
      <Deco src="/img/thank-you/clover.svg" size={180} rotate={14} className="-right-[50px] top-[504px] hidden xl:block" />
      <Deco src="/img/thank-you/pill.svg" size={150} rotate={-28} className="-bottom-[10px] left-[17px] hidden xl:block" />

      <Header active="None" />

      <div className="relative mx-auto mt-10 flex max-w-[1120px] flex-col gap-10 lg:mt-[72px] lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div className="flex w-full flex-col items-start gap-5 lg:w-[500px] lg:shrink-0">
          <span className="flex size-[56px] items-center justify-center rounded-[12px] bg-success-bg">
            <img src="/img/thank-you/check.svg" alt="" width={22} height={22} />
          </span>
          <h1 className="font-display text-[clamp(44px,12vw,80px)] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink">
            You’re in. Now book your call.
          </h1>
          <div className="flex flex-col gap-[18px]">
            <p className="text-[17px] leading-[1.55] text-secondary lg:text-[19px] lg:leading-[29.4px]">
              We have your details. Pick a 15-minute slot and we’ll walk you through your audit, or talk scope if you
              asked about a build.
            </p>
            <p className="text-[15px] leading-[22.5px] text-secondary">
              We reply within <b className="font-semibold text-ink">4 working hours</b> · audits are ready within{" "}
              <b className="font-semibold text-ink">48 hours</b>
            </p>
          </div>
        </div>

        <div className="glass flex w-full flex-col gap-5 rounded-[28px] bg-white p-5 sm:p-[31px] lg:w-[587px] lg:shrink-0">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-[20px] font-bold leading-[26px] tracking-[-0.3px] text-ink">
              Pick a 15-minute slot
            </h2>
            <span className="rounded-[11px] bg-success-bg px-[10px] py-[4px] text-[12px] font-semibold text-success-text">
              Google Meet
            </span>
          </div>
          {/* Placeholder for the Cal.com embed */}
          <div
            id="booking-calendar"
            className="flex h-[340px] flex-col items-center justify-center gap-3 rounded-[18px] border-2 border-dashed border-line bg-white px-4 text-center sm:h-[440px]"
          >
            <img src="/img/thank-you/calendar.svg" alt="" width={36} height={36} />
            <p className="text-[16px] font-semibold text-ink">Booking calendar</p>
            <p className="text-[14px] text-muted">Embed Cal.com here: 15-minute slots, IST, next 14 days.</p>
          </div>
          <p className="text-[13px] text-muted">
            Can’t find a time? Message us on WhatsApp and we’ll fit you in.
          </p>
        </div>
      </div>
    </section>
  );
}
