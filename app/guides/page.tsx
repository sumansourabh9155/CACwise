import Link from "next/link";
import Footer from "../components/Footer";
import Header from "../components/Header";
import JsonLd from "../components/JsonLd";
import { Eyebrow, container } from "../components/ui";
import { breadcrumbSchema } from "../schema";
import { pageMetadata } from "../seo";
import { guides } from "./_content/guides";

export const metadata = pageMetadata({
  title: "Performance Marketing Guides for D2C Brands | CACwise",
  description:
    "Practical guides on lowering CAC: Meta Conversions API, ad creative testing, break-even ROAS and fixes for ecommerce and D2C ad accounts.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ])}
      />
      <div className="px-4 pt-4">
        <Header active="None" />
      </div>
      <section className={`${container} pb-8 pt-14 md:pt-20`}>
        <nav aria-label="Breadcrumb" className="mb-6 text-[14px] text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-ink hover:underline">Home</Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">Guides</li>
          </ol>
        </nav>
        <Eyebrow>Guides</Eyebrow>
        <h1 className="mt-3 max-w-[820px] text-balance font-display text-[clamp(34px,6vw,56px)] font-extrabold leading-[1.06] tracking-[-1.7px] text-ink">
          Guides: lower your CAC with better ads, tracking and creative
        </h1>
        <p className="mt-5 max-w-[680px] text-[17px] leading-[1.65] text-body sm:text-[19px]">
          Plain-English, practical guides from the team that runs Meta and Google ads for D2C and ecommerce brands. No hype and no guaranteed results, just the checks and numbers we use in real accounts.
        </p>
      </section>
      <section className={`${container} pb-20 pt-6`} aria-label="All guides">
        <ul className="grid gap-5 md:grid-cols-2">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}`}
                className="lift card-shadow flex h-full flex-col gap-3 rounded-[20px] border border-line bg-white p-6 sm:p-7"
              >
                <span className="text-[13px] font-semibold uppercase tracking-[1.2px] text-muted">{g.readingMinutes} min read</span>
                <h2 className="font-display text-[22px] font-bold leading-[1.25] tracking-[-0.5px] text-ink sm:text-[24px]">{g.h1}</h2>
                <p className="text-[16px] leading-[1.6] text-body">{g.summary}</p>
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
