import JsonLd from "../components/JsonLd";
import { pageMetadata } from "../seo";
import { breadcrumbSchema } from "../schema";
import type { Metadata } from "next";
import { guides } from "./_content/guides";
import { Banner, C, Card, CtaBand, Label, Ruled, Title } from "../_kit/kit";

export const metadata = pageMetadata({
  title: "Performance Marketing Guides for D2C Brands | CACwise",
  description:
    "Practical guides on lowering CAC: Meta Conversions API, ad creative testing, break-even ROAS and fixes for ecommerce and D2C ad accounts.",
  path: "/guides",
});

const looks = [
  { shape: "rise", palette: "warm", bar: C.lilac },
  { shape: "funnel", palette: "mono", bar: C.orange },
  { shape: "bloom", palette: "lilac", bar: C.orange },
  { shape: "wave", palette: "sage", bar: C.lilac },
] as const;

export default function TrialGuidesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }])} />
      <Banner shape="bloom" palette="lilac" className="h-[180px] md:h-[max(280px,15vw)]" />
      <Title
        note="Plain-English, practical guides from the team that runs Meta and Google ads for D2C and ecommerce brands. No hype and no guaranteed results."
        title="Guides to lowering your CAC"
        foot={<Label>Better ads, tracking and creative</Label>}
      />
      <Ruled label="All guides">
        <ul className="grid gap-x-3 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map((g, i) => {
            const l = looks[i % looks.length];
            return (
              <li key={g.slug}>
                <Card href={`/guides/${g.slug}`} title={g.h1} sub={`${g.readingMinutes} min read`} text={g.summary} shape={l.shape} palette={l.palette} bar={l.bar} />
              </li>
            );
          })}
        </ul>
      </Ruled>
      <CtaBand />
    </>
  );
}
