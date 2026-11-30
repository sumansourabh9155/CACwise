import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "../site";
import { ArrowRightIcon } from "./icons";

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const mark = size === "lg" ? 32 : 30;
  return (
    <span className="flex items-center gap-[9.4px]">
      <Image src="/img/mark.svg" alt="" width={mark} height={mark} priority />
      <span
        className={`font-display tracking-[-0.7px] text-black ${size === "lg" ? "text-[24px]" : "text-[22px]"}`}
      >
        <span className="font-extrabold">CAC</span>
        <span className="font-semibold">wise</span>
      </span>
    </span>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-center gap-[8px] ${className}`}>
      <span className="flex size-[11.3px] items-center justify-center">
        <span className="block size-[8px] rotate-45 rounded-[1.5px] bg-brand" />
      </span>
      <p className="eyebrow">{children}</p>
    </div>
  );
}

export function AuditButton({
  children = "Get my free audit",
  arrow = false,
  className = "",
  href = site.auditHref,
}: {
  children?: ReactNode;
  arrow?: boolean;
  className?: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className={`btn-dark inline-flex items-center justify-center gap-[9px] whitespace-nowrap rounded-[16px] ${className}`}
    >
      {children}
      {arrow && <ArrowRightIcon size={18} />}
    </Link>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  align = "center",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  align?: "center" | "left";
}) {
  const center = align === "center";
  return (
    <div
      className={`flex max-w-[781px] flex-col gap-[14px] ${center ? "items-start text-left md:items-center md:text-center" : "items-start"}`}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="h2">{title}</h2>
      {lead && (
        <p className="max-w-[761px] text-pretty text-[16px] leading-[1.55] text-body sm:text-[18px] sm:leading-[27.9px]">
          {lead}
        </p>
      )}
    </div>
  );
}

export const container = "mx-auto w-full max-w-[1120px] px-5 xl:px-0";
