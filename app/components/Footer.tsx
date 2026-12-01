import Link from "next/link";
import { site } from "../site";
import { AuditButton, Logo } from "./ui";

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Growth",
    links: [
      { label: "Paid ads", href: "/services" },
      { label: "Creative engine", href: "/services" },
      { label: "Tracking + analytics", href: "/services" },
      { label: "SEO, lifecycle + more", href: "/services" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "Websites + stores", href: "/studio" },
      { label: "Apps + platforms", href: "/studio" },
      { label: "AI + automation", href: "/studio" },
      { label: "UI/UX + brand", href: "/studio" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Guides", href: "/guides" },
      { label: "CAC calculator", href: "/cac-calculator" },
      { label: "Privacy policy", href: "/privacy" },
    ],
  },
  {
    title: "Talk to us",
    links: [
      { label: site.email, href: `mailto:${site.email}` },
      ...(site.whatsapp ? [{ label: "WhatsApp", href: site.whatsapp }] : []),
      ...(site.linkedin ? [{ label: "LinkedIn", href: site.linkedin }] : []),
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#d4e7e9] to-olive px-3 pt-[72px] sm:px-[52px]">
      <div className="rounded-t-[24px] bg-canvas px-6 pb-8 pt-14 sm:px-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-8">
          <div className="flex shrink-0 flex-col items-start gap-4 lg:w-[356px]">
            <Link href="/">
              <Logo size="lg" />
            </Link>
            <p className="text-[16px] leading-[25.6px] text-secondary">
              Performance marketing that lowers your CAC, plus a studio that builds what you need to grow.
            </p>
            <div className="flex flex-col gap-4 pt-[6px]">
              <p className="text-[13px] font-semibold text-ink">Start with a free audit</p>
              <AuditButton className="px-[21.3px] py-[17px] text-[16px] leading-none">
                Get my free audit
              </AuditButton>
            </div>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((c) => (
              <div key={c.title} className="flex flex-col gap-[18.5px]">
                <p className="text-[12.5px] font-semibold uppercase tracking-[1.2px] text-ink">{c.title}</p>
                <ul className="flex flex-col gap-[17px] text-[15px] leading-[21px] text-secondary">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="transition-colors hover:text-ink">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex items-center justify-between border-t border-line pt-5 text-[13px] text-muted">
          <p>© 2026 CACwise</p>
          <p>cacwise.com</p>
        </div>
      </div>
    </footer>
  );
}
