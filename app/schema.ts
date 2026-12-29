import { site } from "./site";

/** schema.org JSON-LD builders. Render with <JsonLd data={...} />. */
const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

const sameAs = [site.linkedin, site.founderLinkedin].filter(Boolean);

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: site.name,
  alternateName: "CACwise Performance Marketing",
  url: site.url,
  logo: { "@type": "ImageObject", url: `${site.url}/logo.png`, width: 512, height: 512 },
  image: `${site.url}/opengraph-image`,
  description:
    "Founder-led performance marketing agency. We fix tracking, ship new ad creative every week and run Meta and Google ads so every new customer costs less. CACwise Studio designs and builds websites, apps and AI tools.",
  email: site.email,
  telephone: site.phoneHref.replace("tel:", ""),
  founder: { "@type": "Person", name: "Arti Mahto", jobTitle: "Founder" },
  areaServed: [{ "@type": "Country", name: "India" }, { "@type": "Place", name: "Worldwide" }],
  knowsAbout: [
    "Customer acquisition cost",
    "Meta Ads",
    "Google Ads",
    "Conversions API",
    "Ad creative testing",
    "Conversion rate optimisation",
    "Server-side tracking",
  ],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Meta Ads management", url: `${site.url}/services` } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Google Ads management", url: `${site.url}/services` } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Ad creative production", url: `${site.url}/services` } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Conversion tracking setup", url: `${site.url}/services` } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website, app and AI development", url: `${site.url}/studio` } },
  ],
  ...(sameAs.length ? { sameAs } : {}),
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": SITE_ID,
  url: site.url,
  name: site.name,
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.path === "/" ? site.url : `${site.url}${it.path}`,
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function articleSchema(a: {
  title: string;
  description: string;
  path: string;
  published: string;
  modified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    mainEntityOfPage: `${site.url}${a.path}`,
    datePublished: a.published,
    dateModified: a.modified ?? a.published,
    inLanguage: "en-IN",
    image: `${site.url}/opengraph-image`,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function serviceSchema(s: { name: string; description: string; path: string; serviceType: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.serviceType,
    description: s.description,
    url: `${site.url}${s.path}`,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "India" },
  };
}

export { ORG_ID };
