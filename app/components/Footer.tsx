import Link from "next/link";
import { AuditButton, Logo } from "./ui";

const columns = [
  { title: "Growth", links: ["Paid ads", "Creative engine", "Tracking + analytics", "SEO, lifecycle + more"] },
  { title: "Studio", links: ["Websites + stores", "Apps + platforms", "AI + automation", "UI/UX + brand"] },
  { title: "Company", links: ["About", "Privacy policy"] },
  { title: "Talk to us", links: ["hello@cacwise.com", "WhatsApp", "LinkedIn"] },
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
                    <li key={l}>{l}</li>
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
