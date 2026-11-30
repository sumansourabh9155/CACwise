"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AuditButton, Logo } from "./ui";

const links = [
  { label: "Home", href: "/" },
  { label: "Growth", href: "/services" },
  { label: "Studio", href: "/studio" },
  { label: "About", href: "/about" },
];

export default function Header({ active = "Home" }: { active?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="relative z-30 mx-auto w-full max-w-[1230px] rounded-[16px] border border-line bg-white shadow-[0_2px_3px_rgba(54,45,39,0.03),0_20px_25px_-8px_rgba(54,45,39,0.24)]">
      <div className="flex h-[58px] items-center justify-between pl-4 pr-[6px] md:h-[62px] md:pl-[21px] md:pr-[9px]">
        <Link href="/" aria-label="CACwise home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-[2px] md:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className={`rounded-[10px] px-[14px] py-[13px] text-[15px] leading-none text-ink ${
                l.label === active ? "bg-surface-muted font-semibold" : "font-medium"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <AuditButton className="rounded-[12px] px-[17.7px] py-[13px] text-[15px] leading-none">
            Get my free audit
          </AuditButton>
        </div>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="flex size-[44px] items-center justify-center rounded-[12px] border border-line bg-white text-ink transition-colors hover:bg-surface-muted md:hidden"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
            <path
              d="M3 5h14M3 10h14M3 15h14"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              className={`origin-center transition-opacity duration-200 ${open ? "opacity-0" : "opacity-100"}`}
            />
            <path
              d="M5 5l10 10M15 5L5 15"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              className={`transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`}
            />
          </svg>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="overflow-hidden">
          <nav className="flex flex-col gap-1 border-t border-line px-3 pb-3 pt-3" aria-label="Mobile">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className={`rounded-[10px] px-[14px] py-[13px] text-[16px] leading-none text-ink transition-colors hover:bg-surface-muted ${
                  l.label === active ? "bg-surface-muted font-semibold" : "font-medium"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <AuditButton className="mt-2 w-full px-[18px] py-[16px] text-[16px] leading-none" arrow>
              Get my free audit
            </AuditButton>
          </nav>
        </div>
      </div>
    </header>
  );
}
