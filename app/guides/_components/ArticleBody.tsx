import Link from "next/link";
import type { ReactNode } from "react";
import type { Block, Section } from "../_content/guides";
import { C } from "../../_kit/kit";

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

/** Renders **bold** and [text](/path) inside a string. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(TOKEN).filter(Boolean);
  return (
    <>
      {parts.map((part, i): ReactNode => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-black">
              {part.slice(2, -2)}
            </strong>
          );
        }
        const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (m) {
          return (
            <Link key={i} href={m[2]} className="font-medium text-black underline decoration-[#fd7140] decoration-2 underline-offset-[3px] hover:bg-[#f5f7f9]">
              {m[1]}
            </Link>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

const bodyText = "text-[17px] leading-[1.75] text-[#333] md:text-[18px]";

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p className={bodyText}>
          <Inline text={block.text} />
        </p>
      );
    case "h3":
      return <h3 className="mt-3 text-[23px] leading-[1.3]">{block.text}</h3>;
    case "ul":
      return (
        <ul className={`${bodyText} list-[square] space-y-2 pl-6 marker:text-[#fd7140]`}>
          {block.items.map((t, i) => (
            <li key={i} className="pl-1">
              <Inline text={t} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className={`${bodyText} list-decimal space-y-2.5 pl-6 marker:font-semibold marker:text-black`}>
          {block.items.map((t, i) => (
            <li key={i} className="pl-1">
              <Inline text={t} />
            </li>
          ))}
        </ol>
      );
    case "callout":
      return (
        <aside className="p-6 md:p-8" style={{ background: C.lilac }}>
          {block.title && <p className="mb-2 text-[20px] leading-[1.3]">{block.title}</p>}
          <p className="text-[16px] leading-[1.7] md:text-[17px]">
            <Inline text={block.text} />
          </p>
        </aside>
      );
    case "table":
      return (
        <div className="overflow-x-auto border border-black/30">
          <table className="w-full min-w-[480px] border-collapse text-left text-[15px] leading-[1.5] text-[#333]">
            <caption className="sr-only">{block.caption}</caption>
            <thead>
              <tr style={{ background: C.paper }}>
                {block.headers.map((h, i) => (
                  <th key={i} scope="col" className="px-4 py-3 font-semibold text-black">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t border-black/30 align-top">
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row" className="px-4 py-3 font-medium text-black">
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
        <div className="border border-black/30 p-6 md:p-8">
          <p className="mb-3 flex items-center gap-2 text-[12px] uppercase font-mono-site">
            <span aria-hidden className="size-2.5" style={{ background: C.orange }} />
            Worked example
          </p>
          <p className="mb-4 text-[20px] leading-[1.35]">{block.title}</p>
          <dl className="border-t border-black/30 text-[16px] leading-[1.5]">
            {block.rows.map(([k, v], i) => (
              <div key={i} className="flex flex-col gap-1 border-b border-black/30 py-3 sm:flex-row sm:gap-6">
                <dt className="text-[#333] sm:w-[40%] sm:shrink-0">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          {block.result && (
            <p className="mt-5 px-4 py-3 text-[16px] leading-[1.6]" style={{ background: C.sage }}>
              {block.result}
            </p>
          )}
        </div>
      );
  }
}

export default function ArticleBody({ sections }: { sections: Section[] }) {
  return (
    <div className="flex flex-col gap-14">
      {sections.map((s) => (
        <section key={s.id} aria-labelledby={s.id} className="flex flex-col gap-5">
          <h2 id={s.id} className="scroll-mt-24 text-[28px] leading-[1.2] tracking-[-0.5px] md:text-[36px]">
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
