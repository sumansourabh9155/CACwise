import Link from "next/link";
import type { ReactNode } from "react";
import type { Block, Section } from "../_content/guides";

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
const linkClass =
  "font-medium text-brand-hover underline decoration-brand-hover/40 underline-offset-[3px] hover:decoration-brand-hover";

/** Renders **bold** and [text](/path) inside a string. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(TOKEN).filter(Boolean);
  return (
    <>
      {parts.map((part, i): ReactNode => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-ink">
              {part.slice(2, -2)}
            </strong>
          );
        }
        const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (m) {
          return (
            <Link key={i} href={m[2]} className={linkClass}>
              {m[1]}
            </Link>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

const bodyText = "text-[17px] leading-[1.7] text-body sm:text-[18px]";

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p className={bodyText}>
          <Inline text={block.text} />
        </p>
      );
    case "h3":
      return <h3 className="mt-2 font-display text-[21px] font-bold leading-[1.3] tracking-[-0.3px] text-ink">{block.text}</h3>;
    case "ul":
      return (
        <ul className={`${bodyText} list-disc space-y-2 pl-6 marker:text-brand`}>
          {block.items.map((t, i) => (
            <li key={i} className="pl-1">
              <Inline text={t} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className={`${bodyText} list-decimal space-y-2.5 pl-6 marker:font-semibold marker:text-ink`}>
          {block.items.map((t, i) => (
            <li key={i} className="pl-1">
              <Inline text={t} />
            </li>
          ))}
        </ol>
      );
    case "callout":
      return (
        <aside className="rounded-[16px] border border-line bg-peach-50 p-5 sm:p-6">
          {block.title && <p className="mb-1.5 font-display text-[17px] font-bold text-ink">{block.title}</p>}
          <p className="text-[16px] leading-[1.65] text-body sm:text-[17px]">
            <Inline text={block.text} />
          </p>
        </aside>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-[16px] border border-line bg-white">
          <table className="w-full min-w-[480px] border-collapse text-left text-[15px] leading-[1.5] text-body">
            <caption className="sr-only">{block.caption}</caption>
            <thead>
              <tr className="bg-surface-muted">
                {block.headers.map((h, i) => (
                  <th key={i} scope="col" className="px-4 py-3 font-semibold text-ink">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t border-line align-top">
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row" className="px-4 py-3 font-medium text-ink">
                        {cell}
                      </th>
                    ) : (
                      <td key={c} className="px-4 py-3">
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "example":
      return (
        <div className="rounded-[16px] border border-line bg-white p-5 card-shadow sm:p-6">
          <p className="mb-3 text-[12.5px] font-semibold uppercase tracking-[1.5px] text-muted">Worked example</p>
          <p className="mb-4 font-display text-[18px] font-bold leading-[1.35] text-ink">{block.title}</p>
          <dl className="divide-y divide-line text-[15.5px] leading-[1.5]">
            {block.rows.map(([k, v], i) => (
              <div key={i} className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:gap-6">
                <dt className="text-muted sm:w-[40%] sm:shrink-0">{k}</dt>
                <dd className="font-medium text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          {block.result && (
            <p className="mt-4 rounded-[12px] bg-success-bg px-4 py-3 text-[15.5px] leading-[1.55] text-success-text">{block.result}</p>
          )}
        </div>
      );
  }
}

export default function ArticleBody({ sections }: { sections: Section[] }) {
  return (
    <div className="flex flex-col gap-12">
      {sections.map((s) => (
        <section key={s.id} aria-labelledby={s.id} className="flex flex-col gap-5">
          <h2
            id={s.id}
            className="scroll-mt-24 font-display text-[26px] font-extrabold leading-[1.2] tracking-[-0.8px] text-ink sm:text-[32px]"
          >
            {s.heading}
          </h2>
          {s.blocks.map((b, i) => (
            <BlockView key={i} block={b} />
          ))}
        </section>
      ))}
    </div>
  );
}
