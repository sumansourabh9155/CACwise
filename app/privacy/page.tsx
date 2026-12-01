import type { Metadata } from "next";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { Eyebrow, container } from "../components/ui";
import { sections } from "./_components/content";
import { pageMetadata } from "../seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy | CACwise",
  description: "How CACwise collects, uses and protects your data, and the rights you have under India's DPDP Act.",
  path: "/privacy",
});

function Deco({ src, size, rotate, className }: { src: string; size: number; rotate: number; className: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute hidden ${className}`}
      style={{ width: size, height: size, transform: `rotate(${rotate}deg)` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="size-full" />
    </div>
  );
}

export default function PrivacyPage() {
  return (
    <main>
      <section
        className="relative overflow-hidden px-3 pb-[72px] pt-4"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 14% 22% at 4% 100%, rgba(213,213,145,0.95), rgba(213,213,145,0) 100%), radial-gradient(ellipse 8% 22% at 100% 100%, rgba(196,201,110,0.85), rgba(196,201,110,0) 100%), radial-gradient(ellipse 16% 22% at 50% 0%, rgba(212,231,233,0.75), rgba(212,231,233,0) 100%)",
        }}
      >
        <Header active="" />
        <div className={`${container} relative mt-[52px] max-md:-mx-3 max-md:w-[calc(100%+24px)]`}>
          <div className="flex items-start justify-between pt-5">
            <div className="flex flex-col gap-[29.7px]">
              <Eyebrow>Legal</Eyebrow>
              <h1 className="font-display text-[42px] font-extrabold leading-[44px] tracking-[-1.5px] text-ink md:text-[80px] md:leading-[81.6px] md:tracking-[-2.8px]">
                Privacy policy
              </h1>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/privacy/hero-icon.svg" alt="" className="hidden size-[110px] md:block" />
          </div>
          <p className="mt-[17px] text-[17px] leading-[22px] text-secondary">
            Last updated: <span>1 December 2026</span>
          </p>
        </div>
        <Deco src="/img/privacy/deco-ring.svg" size={160} rotate={-20} className="left-[-30px] top-[145px] min-[1400px]:block" />
        <Deco src="/img/privacy/deco-clover.svg" size={180} rotate={14} className="lg:block left-[1290px] top-[250px] max-[1500px]:left-auto max-[1500px]:right-[-30px]" />
        <Deco src="/img/privacy/deco-pill.svg" size={150} rotate={-28} className="left-[40px] top-[300px] min-[1400px]:block" />
      </section>

      <section className={`${container} flex flex-col gap-10 pb-16 pt-14 md:pb-[120px]`}>
        {sections.map((s) => (
          <article key={s.title} className="flex max-w-[761px] flex-col gap-[14px]">
            <h2 className="font-display text-[24px] font-semibold leading-[30px] tracking-[-0.5px] text-ink">
              {s.title}
            </h2>
            {s.blocks.map((b, i) =>
              typeof b === "string" ? (
                <p key={i} className="text-[16px] leading-[25.6px] text-secondary">
                  {b}
                </p>
              ) : (
                <ul key={i} className="flex flex-col gap-2 pl-[6px]">
                  {b.map((li) => (
                    <li key={li} className="flex items-start gap-[14px] text-[16px] leading-[25.6px] text-body">
                      <span aria-hidden className="mt-[10px] block size-[5px] shrink-0 rounded-full bg-body" />
                      {li}
                    </li>
                  ))}
                </ul>
              ),
            )}
          </article>
        ))}
      </section>
      <Footer />
    </main>
  );
}
