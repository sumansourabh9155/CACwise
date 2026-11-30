import type { ReactNode } from "react";

export const PURPLE = "#4921ba";

export function StudioEyebrow({
  children,
  color = PURPLE,
  center = false,
}: {
  children: ReactNode;
  color?: string;
  center?: boolean;
}) {
  return (
    <div className={`flex items-center gap-[8px] ${center ? "justify-center" : ""}`}>
      <span className="flex size-[11.3px] items-center justify-center">
        <span className="block size-[8px] rotate-45 rounded-[1.5px]" style={{ background: color }} />
      </span>
      <p className="eyebrow leading-[15px]" style={{ color: color === PURPLE ? PURPLE : undefined }}>
        {children}
      </p>
    </div>
  );
}

/** Figma icon SVGs (colors baked in) */
export function Icon({ src, size }: { src: string; size: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" width={size} height={size} className="shrink-0" />
  );
}

export const cardBase =
  "rounded-[20px] border border-line bg-white shadow-[0_18px_22px_-6px_rgba(32,28,24,0.2),0_2px_2px_rgba(32,28,24,0.04)]";

/** Section headline (Figma: Mobile/H2 32/35, desktop 56). Utility-based so breakpoints can override. */
export const h2Cls =
  "text-balance font-display font-extrabold text-ink text-[32px] leading-[35px] tracking-[-1px] sm:text-[clamp(40px,6vw,56px)] sm:leading-[1.06] sm:tracking-[-1.7px]";

/** Section header stack: left aligned on mobile (per Figma), centered from md. */
export const headStack = "flex flex-col items-start text-left md:items-center md:text-center";
