import Image from "next/image";
import Header from "./Header";
import { AuditButton } from "./ui";
import { ArrowRightIcon, CheckCircle, SearchIcon, TrendingDownIcon } from "./icons";

const img = (name: string) => `/img/chart/${name}.svg`;

function Deco({
  src,
  size,
  rotate,
  className,
}: {
  src: string;
  size: number;
  rotate: number;
  className: string;
}) {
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

function Chart() {
  return (
    <div className="relative mt-3 aspect-[942/272] w-full overflow-clip" role="img" aria-label="Chart: ad spend up, CAC down">
      <div className="absolute inset-[15.38%_2.22%_15.39%_4.45%]">
        <div className="absolute inset-[-0.28%_0]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="block size-full max-w-none" src={img("6262d")} />
        </div>
      </div>
      <div className="absolute inset-[50.77%_2.22%_49.23%_4.45%]">
        <div className="absolute inset-[-0.78px_0]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="block size-full max-w-none" src={img("f6464")} />
        </div>
      </div>
      <p className="absolute right-[2.24%] top-[35%] whitespace-nowrap sm:top-[42.69%] text-right text-[10px] leading-none text-body sm:text-[13.6px]">
        Your break-even CAC
      </p>
      <div className="absolute inset-[26.92%_2.22%_15.38%_4.45%]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="absolute inset-0 block size-full max-w-none" src={img("7ffe0")} />
      </div>
      <div className="absolute inset-[26.92%_2.22%_26.92%_4.45%]">
        <div className="absolute inset-[-1.67%_-0.24%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="block size-full max-w-none" src={img("446dd")} />
        </div>
      </div>
      <div className="absolute inset-[17.31%_2.22%_23.08%_4.45%]">
        <div className="absolute inset-[-0.97%_-0.18%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="block size-full max-w-none" src={img("d98ca")} />
        </div>
      </div>
      <div className="absolute inset-[70.38%_1.45%_24.23%_97%]">
        <div className="absolute inset-[-10.72%_-10.71%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="block size-full max-w-none" src={img("8b344")} />
        </div>
      </div>
      <div className="absolute inset-[14.62%_1.45%_80%_97%]">
        <div className="absolute inset-[-10.72%_-10.71%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="block size-full max-w-none" src={img("db9f4")} />
        </div>
      </div>
      <p className="absolute inset-[91.15%_90.03%_2.97%_4.45%] whitespace-nowrap text-[10px] leading-none text-subtle sm:text-[13.6px]">Month 1</p>
      <p className="absolute inset-[91.15%_58.71%_2.97%_35.56%] whitespace-nowrap text-[10px] leading-none text-subtle sm:text-[13.6px]">Month 2</p>
      <p className="absolute inset-[91.15%_27.6%_2.97%_66.67%] whitespace-nowrap text-[10px] leading-none text-subtle sm:text-[13.6px]">Month 3</p>
      <p className="absolute right-[2.29%] top-[91.15%] text-right whitespace-nowrap text-[10px] leading-none text-subtle sm:text-[13.6px]">Scale</p>
    </div>
  );
}

function Chip({ children, className = "", dark = false }: { children: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <div
      className={`absolute z-10 hidden whitespace-nowrap transition-transform duration-300 hover:-translate-y-1 items-center gap-[10px] rounded-[14px] text-[14px] font-medium min-[1100px]:flex ${
        dark
          ? "bg-ink px-[14px] py-[10px] text-white shadow-[0_12px_15px_rgba(23,23,23,0.25)]"
          : "border border-[rgba(18,18,18,0.04)] bg-white px-[15px] py-[11px] text-ink shadow-[0_12px_15px_rgba(23,23,23,0.1)]"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden px-4 pb-[72px] pt-4"
      style={{
        backgroundColor: "#faf9f6",
        backgroundImage: [
          "radial-gradient(ellipse 423px 397px at 0% 100%, rgba(213,213,145,0.95), rgba(213,213,145,0))",
          "radial-gradient(ellipse 403px 381px at 100% 100%, rgba(196,201,110,0.85), rgba(196,201,110,0))",
          "radial-gradient(ellipse 540px 340px at 50% 0%, rgba(212,231,233,0.75), rgba(212,231,233,0))",
        ].join(","),
      }}
    >
      <Deco src="/img/ring.svg" size={180} rotate={-20} className="left-[-50px] top-[170px] hidden lg:block" />
      <Deco src="/img/sphere.svg" size={120} rotate={0} className="right-[30px] top-[144px] hidden xl:block" />
      <Deco src="/img/clover.svg" size={200} rotate={14} className="right-[-20px] top-[620px] hidden xl:block" />
      <Deco src="/img/square.svg" size={150} rotate={-10} className="left-[43px] top-[640px] hidden xl:block" />

      <Header />

      <div className="relative mx-auto mt-[82px] flex max-w-[1000px] flex-col items-center">
        <div className="glass flex min-h-[33px] items-center gap-2 rounded-[20px] px-[15px] py-[6px] text-[12.5px] font-medium text-ink sm:rounded-full sm:py-0 sm:text-[14px]">
          <span className="size-[8px] shrink-0 rounded-[4px] bg-brand" />
          For growing brands spending $2,000+ a month on ads
        </div>

        <h1 className="mt-[26px] text-center font-display text-[44px] font-extrabold leading-[1.02] tracking-[-1.5px] text-ink sm:text-[64px] md:text-[80px] md:leading-[81.6px] md:tracking-[-2.8px]">
          Scale your ad spend.
          <br />
          <span className="text-[#ff6a3a]">Not your CAC.</span>
        </h1>

        <p className="mt-[25px] max-w-[621px] text-center text-[17px] leading-[1.55] text-body md:text-[19px] md:leading-[29.4px]">
          We fix your tracking, launch new ad creative every week and run your Meta and Google ads. One team, led by the founder.
        </p>

        <form
          id="audit"
          action="/book-call" method="get"
          className="mt-[26px] flex w-full max-w-[760px] flex-col gap-3 rounded-[25px] border border-white bg-white p-[9px] shadow-[0_18px_22px_-6px_rgba(32,28,24,0.2),0_2px_2px_rgba(32,28,24,0.04)] sm:h-[72px] sm:flex-row sm:items-center sm:gap-3 sm:pl-[25px]"
        >
          <SearchIcon size={20} className="hidden shrink-0 text-[#757575] sm:block" />
          <input
            type="text"
            inputMode="url"
            placeholder="Enter your website, e.g. yourbrand.com"
            name="site" aria-label="Your website"
            className="min-w-0 flex-1 bg-transparent px-4 py-3 text-[15px] text-ink outline-none sm:text-[17px] placeholder:text-[#757575] sm:px-0"
          />
          <button
            type="submit"
            className="btn-dark flex items-center justify-center gap-[9px] rounded-[16px] px-[26px] py-[17px] text-[16px] leading-none"
          >
            Get my free audit
            <ArrowRightIcon size={18} />
          </button>
        </form>

        <ul className="mt-[26px] flex flex-wrap items-center justify-center gap-x-[22px] gap-y-2 text-[15px] text-body">
          {["20-point ad account audit", "3 ad concepts you can run", "3 no-fee project places this month"].map((t) => (
            <li key={t} className="flex items-center gap-[7px]">
              <CheckCircle size={20} fill="#22c55e" />
              {t}
            </li>
          ))}
        </ul>

        <div className="relative mt-[64px] w-full max-w-[1000px]">
          <div className="glass relative w-full rounded-[24px] p-5 sm:rounded-[32px] sm:p-[27px] sm:pb-[22px]">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <p className="text-[15px] font-semibold text-ink">What we work toward, month by month</p>
              <div className="flex items-center gap-[18px] text-[13px] text-body">
                <span className="flex items-center gap-[6px]">
                  <span className="h-[3px] w-[18px] rounded-[1.5px] bg-ink" />
                  Ad spend
                </span>
                <span className="flex items-center gap-[6px]">
                  <span className="h-[3px] w-[18px] rounded-[1.5px] bg-brand" />
                  New-customer CAC
                </span>
              </div>
            </div>
            <Chart />
            <p className="mt-3 text-[12px] text-subtle sm:mt-2">Illustration of the goal, not client data.</p>
          </div>

          <Chip className="-left-[36px] top-[160px]">
            <span className="flex size-[26px] items-center justify-center rounded-[8px] bg-success-bg">
              <CheckCircle size={16} fill="#22a35a" />
            </span>
            Conversions API live
          </Chip>
          <Chip className="-right-[40px] top-[104px]">
            <span className="flex gap-[6px]">
              <span className="h-[24px] w-[18px] rounded-[5px]" style={{ backgroundImage: "linear-gradient(160deg,#ffd9c7,#ff4d00)" }} />
              <span className="h-[24px] w-[18px] rounded-[5px]" style={{ backgroundImage: "linear-gradient(160deg,#fff0d6,#ff9a6b)" }} />
              <span className="absolute left-[26px] top-[10px] h-[24px] w-[18px] rounded-[5px]" style={{ backgroundImage: "linear-gradient(160deg,#e2deff,#4921ba)" }} />
            </span>
            New creatives every week
          </Chip>
          <Chip dark className="right-[49px] top-[360px]">
            <TrendingDownIcon size={18} className="text-brand" />
            CAC under break-even
          </Chip>
        </div>
      </div>
    </section>
  );
}
