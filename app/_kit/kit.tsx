/* Editorial "report" system: white page, black rules, mono labels, big type, flat colour chapters. */
import Link from "next/link";
import { offerLine } from "./content";
import Glyph, { type Palette, type Shape } from "./Glyph";

export const C = {
  orange: "#fd7140",
  lilac: "#cfaafe",
  sage: "#d2ddd3",
  ink: "#0d0d0d",
  paper: "#f5f7f9",
} as const;

export const wrap = "w-full px-4 md:px-[22px]";
/** Art and colour blocks run to the window edges. */
export const bleed = "w-full";
/** Two-column page grid: right column starts near the middle. */
export const split = "grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8";

export const h2 = "text-[34px] leading-[1.05] tracking-[-0.02em] md:text-[46px]";
export const body = "text-[16px] leading-[1.6] md:text-[17px]";

export function Label({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`font-mono-site text-[12px] uppercase tracking-[0.02em] ${className}`}>{children}</p>;
}

/** Section that opens with a black rule and a mono label. */
export function Ruled({ label, children, id, className = "" }: { label?: string; children: React.ReactNode; id?: string; className?: string }) {
  return (
    <section id={id} className={`${wrap} scroll-mt-20 py-12 md:py-20 ${className}`}>
      <div className="border-t border-black pt-5">
        {label && <Label className="mb-8 md:mb-12">{label}</Label>}
        {children}
      </div>
    </section>
  );
}

export function Banner({ shape, palette, className = "h-[220px] md:h-[42svh] md:min-h-[320px]" }: { shape: Shape; palette?: Palette; className?: string }) {
  return (
    <div className={bleed}>
      <div className={`overflow-hidden ${className}`}>
        <Glyph shape={shape} palette={palette} />
      </div>
    </div>
  );
}

/** Page opening: small note on the left, very large title on the right. */
export function Title({ note, title, children, foot }: { note?: React.ReactNode; title: React.ReactNode; children?: React.ReactNode; foot?: React.ReactNode }) {
  return (
    <section className={`${wrap} flex flex-1 flex-col pb-6 pt-5`}>
      <div className={split}>
        <div className="order-2 md:order-1">{note && <p className="max-w-[340px] text-[18px] leading-[1.35]">{note}</p>}</div>
        <div className="order-1 md:order-2">
          <h1 className="text-[46px] leading-[0.98] tracking-[-0.035em] md:text-[clamp(56px,min(7vw,11.5svh),168px)]">{title}</h1>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
      {foot && <div className={`${split} mt-auto items-end pt-10`}>{foot}</div>}
    </section>
  );
}

/** Black bar call to action. */
export function Bar({ children, href, light = false }: { children: React.ReactNode; href: string; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`group flex min-h-16 w-full items-center justify-between gap-6 px-4 text-[16px] transition-colors ${light ? "bg-white text-black hover:bg-[#f5f7f9]" : "bg-black text-white hover:bg-[#262626]"}`}
    >
      <span>{children}</span>
      <span aria-hidden className="text-[24px] leading-none transition-transform group-hover:translate-x-1">→</span>
    </Link>
  );
}

export function ButtonLink({ children, href = "/book-call", tone = "black" }: { children: React.ReactNode; href?: string; tone?: "black" | "orange" | "white" }) {
  const bg = { black: "bg-black text-white", orange: "bg-[#fd7140] text-black", white: "bg-white text-black" }[tone];
  return (
    <Link href={href} className={`inline-flex items-center gap-10 px-4 py-4 text-[16px] transition-opacity hover:opacity-85 ${bg}`}>
      {children}
      <span aria-hidden>↗</span>
    </Link>
  );
}

/** Underlined link row with an arrow. */
export function RowLink({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <Link href={href} className="group flex items-center justify-between gap-4 border-t border-black py-3 text-[15px]">
      {children}
      <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
    </Link>
  );
}

/** Numbered colour-block chapter. */
export function Chapter({
  id,
  num,
  name,
  title,
  text,
  cover,
  cta,
  href,
  color,
  shape,
  palette,
}: {
  id?: string;
  num: string;
  name: string;
  title: string;
  text: string;
  cover: readonly string[];
  cta: string;
  href: string;
  color: string;
  shape: Shape;
  palette: Palette;
}) {
  return (
    <section id={id} className={`${bleed} scroll-mt-20 py-3 md:py-10`}>
      <div className="p-4 md:p-[22px]" style={{ background: color }}>
        <div className="border-t border-black pt-4">
          <div className="grid gap-6 md:grid-cols-2 md:gap-4">
            <p className="text-[48px] leading-[0.95] tracking-[-0.035em] md:text-[72px]">
              {num}
              <br />
              {name}
            </p>
            <div className="max-w-[460px]">
              <h2 className="text-[30px] leading-[1.08] tracking-[-0.02em] md:text-[38px]">{title}</h2>
              <p className="mt-6 text-[15px] leading-[1.55]">{text}</p>
            </div>
          </div>
          <div className="mt-12 grid gap-4 md:mt-24 md:grid-cols-2">
            <div className="min-h-[220px] overflow-hidden">
              <Glyph shape={shape} palette={palette} rows={44} />
            </div>
            <div className="flex min-w-0 flex-col justify-end">
              <Label className="mb-4">In this fix, we’ll cover:</Label>
              <ul className="mb-4 max-w-[460px]">
                {cover.map((c) => (
                  <li key={c} className="border-b border-black/35 py-3 text-[15px]">
                    {c}
                  </li>
                ))}
              </ul>
              <Bar href={href}>{cta}</Bar>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Big numbered rows: 01 / heading / body. */
export function Numbered({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <ol>
      {items.map(([t, b], i) => (
        <li key={t} className="grid gap-3 border-b border-black/30 py-6 first:pt-0 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6">
          <p aria-hidden className="text-[52px] leading-none tracking-[-0.03em]">{String(i + 1).padStart(2, "0")}</p>
          <div>
            <h3 className="text-[18px] leading-[1.3]">{t}</h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#333]">{b}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Credits-style table on white or black. */
export function Table({ head, rows, dark = false }: { head: [string, string]; rows: readonly (readonly [string, string])[]; dark?: boolean }) {
  const line = dark ? "border-white/30" : "border-black/30";
  return (
    <div>
      <div className={`grid grid-cols-2 gap-6 border-b pb-3 ${line}`}>
        <Label>{head[0]}</Label>
        <Label>{head[1]}</Label>
      </div>
      <ul>
        {rows.map(([a, b]) => (
          <li key={a} className={`grid gap-2 border-b py-5 sm:grid-cols-2 sm:gap-6 ${line}`}>
            <p className="text-[20px] leading-[1.2]">{a}</p>
            <p className={`text-[15px] leading-[1.55] ${dark ? "text-[#b5b5b5]" : "text-[#444]"}`}>{b}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Row of very large figures on black. */
export function Stats({ label, lead, items }: { label: string; lead: string; items: readonly (readonly [string, string, string])[] }) {
  return (
    <section className={`${bleed} py-3 md:py-10`}>
      <div className="bg-black p-4 text-white md:p-[22px]">
        <div className="grid border-y border-white/40 lg:grid-cols-[1.2fr_repeat(4,1fr)]">
          <div className="flex flex-col justify-between gap-8 py-5 pr-4">
            <Label>{label}</Label>
            <h2 className="text-[28px] leading-[1.08] tracking-[-0.02em]">{lead}</h2>
          </div>
          {items.map(([big, t, b]) => (
            <div key={t} className="border-t border-white/40 py-5 lg:border-l lg:border-t-0 lg:px-4">
              <p className="text-[48px] leading-none tracking-[-0.035em] xl:text-[62px]">{big}</p>
              <h3 className="mt-8 text-[15px]">{t}</h3>
              <p className="mt-2 text-[14px] leading-[1.55] text-[#b5b5b5]">{b}</p>
              {b.includes("month one is free") && (
                <Link href="/services#guarantee" className="mt-3 inline-block py-1 text-[14px] underline underline-offset-4">Read the terms</Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Card with artwork, a coloured bar under it, title and line. */
export function Card({ href, title, sub, text, shape, palette, bar }: { href: string; title: string; sub?: string; text: string; shape: Shape; palette: Palette; bar: string }) {
  return (
    <Link href={href} className="group flex h-full flex-col">
      <span className="block aspect-[4/3] overflow-hidden">
        <Glyph shape={shape} palette={palette} rows={72} className="transition-transform duration-500 group-hover:scale-105" />
      </span>
      <span aria-hidden className="block h-3" style={{ background: bar }} />
      {sub && <span className="font-mono-site mt-5 text-[12px] uppercase">{sub}</span>}
      <span className="mt-4 text-[21px] leading-[1.2] group-hover:underline">{title}</span>
      <span className="mt-2 text-[14px] leading-[1.55] text-[#555]">{text}</span>
    </Link>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div>
      {items.map((it) => (
        <details key={it.q} className="group border-b border-black/30 first:border-t">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[19px] leading-[1.3] md:text-[22px] [&::-webkit-details-marker]:hidden">
            {it.q}
            <span aria-hidden className="text-[26px] leading-none">
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">−</span>
            </span>
          </summary>
          <p className="max-w-[680px] pb-6 text-[15px] leading-[1.65] text-[#333]">{it.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Black closing block with a one-field website form. */
export function CtaBand({
  title = "Find where your ad money is leaking",
  lead = "A free 20-point audit of your ads, tracking and landing page, plus 3 ad concepts.",
  action,
}: {
  title?: string;
  lead?: string;
  /** Replaces the website form and offer line with a single button. */
  action?: string;
}) {
  return (
    <section className="pt-12 md:pt-20">
      <div className="flex flex-col items-center gap-6 bg-black px-4 py-20 text-center text-white md:py-32">
        <h2 className="max-w-[640px] text-[36px] leading-[1.05] tracking-[-0.02em] md:text-[52px]">{title}</h2>
        <p className="max-w-[520px] text-[16px] leading-[1.5] md:text-[18px]">{lead}</p>
        {action ? (
          <ButtonLink tone="orange">{action}</ButtonLink>
        ) : (
          <>
            <form action="/book-call" className="mt-4 flex w-full max-w-[560px] flex-col sm:flex-row">
              <input name="site" aria-label="Your website" placeholder="Your website" className="min-w-0 flex-1 border border-white/50 bg-white px-4 py-4 text-[16px] text-black outline-none placeholder:text-[#8f8d88] focus:border-[#fd7140]" />
              <button type="submit" className="bg-[#fd7140] px-6 py-4 text-[16px] text-black transition-opacity hover:opacity-85">
                Talk to expert
              </button>
            </form>
            <p className="text-[13px] text-[#a3a3a3]">{offerLine}.</p>
          </>
        )}
      </div>
    </section>
  );
}
