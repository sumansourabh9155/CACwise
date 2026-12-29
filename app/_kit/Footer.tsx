import Link from "next/link";
import { site } from "../site";
import { Label, wrap } from "./kit";

const columns = [
  { title: "Growth", links: [["Services", "/services"], ["CAC calculator", "/cac-calculator"], ["Guides", "/guides"]] },
  { title: "Company", links: [["Studio", "/studio"], ["About", "/about"], ["Privacy policy", "/privacy"]] },
  { title: "Talk to us", links: [["Book a call", "/book-call"], ["Chat on WhatsApp", site.whatsapp], [site.phone, site.phoneHref], [site.email, `mailto:${site.email}`]] },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className={`${wrap} pb-5 pt-10`}>
        <svg viewBox="0 0 1000 215" className="block w-full fill-[#f5f4f2]" aria-hidden>
          <text x="0" y="170" textLength="1000" lengthAdjust="spacingAndGlyphs" fontSize="232" fontWeight="600" letterSpacing="-8">
            CACwise
          </text>
        </svg>
        <div className="mt-14 flex flex-col-reverse gap-10 md:flex-row md:items-end md:justify-between">
          <div className="grid grid-cols-2 gap-x-14 gap-y-8 sm:grid-cols-3">
            {columns.map((c) => (
              <div key={c.title}>
                <Label className="mb-4 text-[#8a8a8a]">{c.title}</Label>
                <ul className="flex flex-col gap-2.5 text-[14px]">
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="break-words hover:underline">{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p aria-hidden className="text-[80px] font-semibold leading-[0.8] tracking-[-0.05em] md:text-[170px]">+CAC↓</p>
        </div>
        <p className="mt-6 border-t border-white/40 pt-4 text-[13px]">© 2026 CACwise. All rights reserved</p>
      </div>
    </footer>
  );
}
