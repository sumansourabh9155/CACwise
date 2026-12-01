import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import JsonLd from "../../components/JsonLd";
import { Eyebrow, container } from "../../components/ui";
import { articleSchema, breadcrumbSchema } from "../../schema";
import { pageMetadata } from "../../seo";
import ArticleBody, { Inline } from "../_components/ArticleBody";
import GuideCta from "../_components/GuideCta";
import { formatDate, getGuide, guides } from "../_content/guides";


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

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const path = `/guides/${g.slug}`;
  const related = g.related.map((s) => getGuide(s)).filter((x) => x !== undefined);

  return (
    <main>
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
      <div className="px-4 pt-4">
        <Header active="None" />
      </div>

      <article className="mx-auto w-full max-w-[720px] px-5 pb-10 pt-12 md:pt-16">
        <nav aria-label="Breadcrumb" className="mb-6 text-[14px] text-muted">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li>
              <Link href="/" className="hover:text-ink hover:underline">Home</Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/guides" className="hover:text-ink hover:underline">Guides</Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">{g.title.replace(" | CACwise", "")}</li>
          </ol>
        </nav>

        <header className="flex flex-col gap-4">
          <Eyebrow>
            Guide · {g.readingMinutes} min read
          </Eyebrow>
          <h1 className="text-balance font-display text-[clamp(30px,5.4vw,46px)] font-extrabold leading-[1.1] tracking-[-1.2px] text-ink">
            {g.h1}
          </h1>
          <p className="text-[18px] leading-[1.6] text-secondary sm:text-[20px]">{g.description}</p>
          <p className="text-[14px] text-muted">
            By CACwise · Updated <time dateTime={g.updated}>{formatDate(g.updated)}</time>
          </p>
        </header>

        <aside className="mt-8 rounded-[20px] border border-line bg-white p-5 card-shadow sm:p-6" aria-labelledby="takeaways">
          <h2 id="takeaways" className="font-display text-[19px] font-bold text-ink">
            Key takeaways
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[16px] leading-[1.6] text-body marker:text-brand">
            {g.takeaways.map((t, i) => (
              <li key={i} className="pl-1">
                <Inline text={t} />
              </li>
            ))}
          </ul>
        </aside>

        <nav aria-label="Table of contents" className="mt-6 rounded-[20px] bg-surface-muted p-5 sm:p-6">
          <p className="font-display text-[17px] font-bold text-ink">In this guide</p>
          <ol className="mt-3 space-y-1.5 text-[15.5px] leading-[1.5]">
            {g.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-body underline decoration-line underline-offset-[3px] hover:text-ink hover:decoration-ink">
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-12">
          <ArticleBody sections={g.sections} />
        </div>
      </article>

      <div className="mx-auto w-full max-w-[720px] px-5 pb-10">
        <GuideCta />
      </div>

      <section className={`${container} pb-20 pt-6`} aria-labelledby="related">
        <h2 id="related" className="font-display text-[26px] font-extrabold tracking-[-0.8px] text-ink sm:text-[32px]">
          Related guides
        </h2>
        <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {related.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/guides/${r.slug}`}
                className="lift card-shadow flex h-full flex-col gap-2 rounded-[20px] border border-line bg-white p-5"
              >
                <span className="text-[13px] font-semibold uppercase tracking-[1.2px] text-muted">{r.readingMinutes} min read</span>
                <span className="font-display text-[19px] font-bold leading-[1.3] text-ink">{r.h1}</span>
                <span className="mt-auto pt-2 text-[15px] font-semibold text-brand-hover">Read the guide →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Footer />
    </main>
  );
}
