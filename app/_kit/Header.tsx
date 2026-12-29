"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { label: "Services", href: "/services" },
  { label: "Studio", href: "/studio" },
  { label: "About", href: "/about" },
  { label: "Guides", href: "/guides" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const lilac = /studio|guides/.test(path);
  const bar = lilac ? "bg-[#cfaafe]" : "bg-[#fd7140]";
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="w-full">
        <div className="flex h-12 items-stretch md:h-14">
          <Link href="/" aria-label="CACwise home" onClick={close} className="flex shrink-0 items-center gap-2 bg-black px-3 text-[22px] tracking-[-0.04em] text-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/mark-v2.svg" alt="" width={22} height={22} />
            CACwise
          </Link>
          <Link href="/book-call" onClick={close} className={`flex min-w-0 flex-1 items-center justify-end gap-3 px-4 text-[14px] md:max-w-[34%] ${bar}`}>
            <span className="truncate">Get my free audit</span>
            <span aria-hidden className="text-[20px] leading-none">+</span>
          </Link>
          <nav aria-label="Main" className="ml-auto hidden items-center gap-10 pl-8 pr-[22px] text-[14px] md:flex lg:gap-14">
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={path.startsWith(l.href) ? "page" : undefined} className="underline-offset-8 hover:underline aria-[current=page]:underline">
                {l.label}
              </Link>
            ))}
          </nav>
          <button type="button" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)} className="flex w-11 shrink-0 items-center justify-center text-[28px] leading-none md:hidden">
            {open ? "×" : "+"}
          </button>
        </div>
        {open && (
          <nav aria-label="Mobile" className="flex flex-col bg-black px-4 py-2 text-white md:hidden">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={close} className="border-b border-white/25 py-4 text-[24px] last:border-0">
                {l.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
