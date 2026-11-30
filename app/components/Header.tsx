import Link from "next/link";
import { AuditButton, Logo } from "./ui";

const links = [
  { label: "Home", href: "/" },
  { label: "Growth", href: "/services" },
  { label: "Studio", href: "/studio" },
  { label: "About", href: "/about" },
];

export default function Header({ active = "Home" }: { active?: string }) {
  return (
    <header className="relative z-20 mx-auto flex h-[62px] w-full max-w-[1230px] items-center justify-between rounded-[16px] border border-line bg-white pl-[21px] pr-[9px] shadow-[0_2px_3px_rgba(54,45,39,0.03),0_20px_25px_-8px_rgba(54,45,39,0.24)]">
      <Link href="/" aria-label="CACwise home">
        <Logo />
      </Link>
      <nav className="hidden items-center gap-[2px] md:flex">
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
      <AuditButton className="rounded-[12px] px-[17.7px] py-[13px] text-[15px] leading-none">
        <span className="hidden sm:inline">Get my free audit</span>
        <span className="sm:hidden">Free audit</span>
      </AuditButton>
    </header>
  );
}
