import type { Metadata } from "next";
import JsonLd from "../../components/JsonLd";
import { articleSchema, breadcrumbSchema } from "../../schema";
import { pageMetadata } from "../../seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getGuide, guides } from "../_content/guides";
import Glyph from "../../_kit/Glyph";
import { bleed, C, Card, CtaBand, h2, Label, Ruled, split, wrap } from "../../_kit/kit";
import ArticleBody, { Inline } from "../_components/ArticleBody";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return pageMetadata({
    title: g.title,
    description: g.description,
    path: `/guides/${g.slug}`,
    type: "article",
    publishedTime: g.published,
    modifiedTime: g.updated,
  });
}

export default async function TrialGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const path = `/guides/${g.slug}`;
  const related = g.related.map((s) => getGuide(s)).filter((x) => x !== undefined);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: g.h1, path },
          ]),
          articleSchema({ title: g.h1, description: g.description, path, published: g.published, modified: g.updated }),
        ]}
      />
      <article>
        <header className={bleed}>
          <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="h-[200px] overflow-hidden md:h-auto md:min-h-[460px]">
              <Glyph shape="rise" palette="mono" rows={80} />
            </div>
            <div className="flex min-w-0 flex-col justify-end gap-5 py-8 md:pl-5">
              <nav aria-label="Breadcrumb">
                <ol className="font-mono-site flex flex-wrap gap-x-2 text-[12px] uppercase">
                  <li><Link href="/" className="hover:underline">Home</Link></li>
                  <li aria-hidden>/</li>
                  <li><Link href="/guides" className="hover:underline">Guides</Link></li>
                  <li aria-hidden>/</li>
                  <li aria-current="page">{g.readingMinutes} min read</li>
                </ol>
              </nav>
              <h1 className="max-w-[760px] text-[38px] leading-[1.03] tracking-[-0.03em] md:text-[62px]">{g.h1}</h1>
              <p className="text-[14px] text-[#555]">
                By CACwise · Updated <time dateTime={g.updated}>{formatDate(g.updated)}</time>
              </p>
            </div>
          </div>
        </header>

        <Ruled label="Summary">
          <div className={split}>
            <p className="max-w-[420px] text-[24px] leading-[1.25] md:text-[30px]">{g.description}</p>
            <aside aria-labelledby="takeaways" className="max-w-[680px]">
              <h2 id="takeaways" className="border-b border-black/30 pb-4 text-[20px]">Key takeaways</h2>
              <ol>
                {g.takeaways.map((t, i) => (
                  <li key={i} className="grid grid-cols-[64px_1fr] gap-4 border-b border-black/30 py-4">
                    <span aria-hidden className="text-[30px] leading-none">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[15px] leading-[1.6]">
                      <Inline text={t} />
                    </span>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </Ruled>

        <div className={`${wrap} py-8`}>
          <div className={split}>
            <nav aria-label="Table of contents" className="self-start md:sticky md:top-24">
              <Label className="mb-3">In this guide</Label>
              <ol className="max-w-[380px]">
                {g.sections.map((s) => (
                  <li key={s.id} className="border-b border-black/30 first:border-t">
                    <a href={`#${s.id}`} className="block py-3 text-[15px] leading-[1.4] hover:bg-[#f5f7f9]">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="min-w-0 max-w-[720px]">
              <ArticleBody sections={g.sections} />
            </div>
          </div>
        </div>
      </article>

      <Ruled label="Further reading">
        <h2 className={`${h2} mb-10`}>Related guides</h2>
        <ul className="grid gap-x-3 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r, i) => (
            <li key={r.slug}>
              <Card
                href={`/guides/${r.slug}`}
                title={r.h1}
                sub={`${r.readingMinutes} min read`}
                text={r.summary}
                shape={(["funnel", "bloom", "wave"] as const)[i % 3]}
                palette={(["warm", "lilac", "sage"] as const)[i % 3]}
                bar={i % 2 ? C.lilac : C.orange}
              />
            </li>
          ))}
        </ul>
      </Ruled>

      <CtaBand title="Want us to fix this in your account?" lead="A free 20-point audit of your ads, tracking and landing page, yours to keep even if you never hire us." />
    </>
  );
}

// Slugs are prerendered; allow an unknown one to block instead of requiring a loading shell.
export const instant = false;
