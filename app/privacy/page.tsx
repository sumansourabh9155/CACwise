import JsonLd from "../components/JsonLd";
import { pageMetadata } from "../seo";
import { breadcrumbSchema } from "../schema";
import type { Metadata } from "next";
import { sections } from "./_components/content";
import { Banner, Label, Ruled, split, Title } from "../_kit/kit";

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

export default function TrialPrivacy() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Privacy policy", path: "/privacy" }])} />
      <Banner shape="wave" palette="sage" className="h-[140px] md:h-[max(200px,10vw)]" />
      <Title title="Privacy policy" foot={<Label>Last updated: 29 December 2026</Label>} />
      <Ruled label="Legal">
        {sections.map((s) => (
          <article key={s.title} className={`${split} border-b border-black/30 py-8 first:pt-0`}>
            <h2 className="text-[24px] leading-[1.2]">{s.title}</h2>
            <div className="flex max-w-[680px] flex-col gap-4 text-[16px] leading-[1.65]">
              {s.blocks.map((b, i) =>
                typeof b === "string" ? (
                  <p key={i} className="break-words">{b}</p>
                ) : (
                  <ul key={i} className="list-[square] pl-5">
                    {b.map((li) => (
                      <li key={li} className="mb-2">{li}</li>
                    ))}
                  </ul>
                ),
              )}
            </div>
          </article>
        ))}
      </Ruled>
    </>
  );
}
