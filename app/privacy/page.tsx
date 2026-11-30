import type { Metadata } from "next";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { Eyebrow, container } from "../components/ui";
import { sections } from "./_components/content";

export const metadata: Metadata = {
  title: "Privacy policy | CACwise",
  description: "How CACwise collects, uses and protects your data.",
};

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

export default function PrivacyPage() {
  return (
    <main>
      <section
        className="relative overflow-hidden px-3 pb-12 pt-4 md:pb-[72px]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 14% 22% at 4% 100%, rgba(213,213,145,0.95), rgba(213,213,145,0) 100%), radial-gradient(ellipse 8% 22% at 100% 100%, rgba(196,201,110,0.85), rgba(196,201,110,0) 100%), radial-gradient(ellipse 16% 22% at 50% 0%, rgba(212,231,233,0.75), rgba(212,231,233,0) 100%)",
        }}
      >
        <Header active="" />
        <div className={`${container} relative mt-10 md:mt-[52px]`}>
          <div className="flex items-start justify-between md:pt-5">
            <div className="flex flex-col gap-[20px] md:gap-[33px]">
              <Eyebrow>Legal</Eyebrow>
              <h1 className="font-display text-[48px] font-extrabold leading-[1.02] tracking-[-1.8px] text-ink md:text-[80px] md:leading-[81.6px] md:tracking-[-2.8px]">
                Privacy policy
              </h1>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/privacy/hero-icon.svg" alt="" className="hidden size-[110px] md:block" />
          </div>
          <p className="mt-4 text-[15px] text-secondary md:text-[17px]">
            Last updated: <span>30 November 2026</span>
          </p>
        </div>
        <Deco src="/img/privacy/deco-ring.svg" size={160} rotate={-20} className="left-[-30px] top-[145px]" />
        <Deco src="/img/privacy/deco-clover.svg" size={180} rotate={14} className="left-[1290px] top-[250px] max-[1500px]:left-auto max-[1500px]:right-[-30px]" />
        <Deco src="/img/privacy/deco-pill.svg" size={150} rotate={-28} className="left-[40px] top-[300px]" />
      </section>

      <section className={`${container} flex flex-col gap-10 pb-16 pt-10 md:pb-[100px] md:pt-14`}>
        {sections.map((s) => (
          <article key={s.title} className="flex max-w-[761px] flex-col gap-[14px]">
            <h2 className="font-display text-[22px] font-semibold tracking-[-0.5px] text-ink md:text-[24px]">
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
