import type { Metadata } from "next";
import Cta from "../components/Cta";
import Footer from "../components/Footer";
import Fixes from "./_components/Fixes";
import ServicesHero from "./_components/Hero";
import Levers from "./_components/Levers";
import Terms from "./_components/Terms";
import JsonLd from "../components/JsonLd";
import { breadcrumbSchema, serviceSchema } from "../schema";
import { pageMetadata } from "../seo";

export const metadata: Metadata = pageMetadata({
  title: "Meta & Google Ads, Creative, Tracking Services | CACwise",
  description:
    "Everything it takes to lower your CAC: Meta and Google ads, weekly ad creative, server-side tracking and CRO, run by one founder-led team.",
  path: "/services",
});

const schema = [
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]),
  serviceSchema({ name: "Meta Ads management", serviceType: "Paid social advertising", path: "/services", description: "Meta (Facebook and Instagram) ads run by a founder-led team with weekly creative testing and consolidated account structure." }),
  serviceSchema({ name: "Google Ads management", serviceType: "Search and performance advertising", path: "/services", description: "Google Search, Performance Max and YouTube campaigns managed against your break-even CAC." }),
  serviceSchema({ name: "Ad creative production", serviceType: "Advertising creative", path: "/services", description: "Statics, edited UGC and creator videos shipped every week, each built around one distinct idea." }),
  serviceSchema({ name: "Conversion tracking setup", serviceType: "Analytics and tracking", path: "/services", description: "Meta Pixel and Conversions API, Google Enhanced Conversions and GA4, deduplicated so ad platforms learn from real orders." }),
  serviceSchema({ name: "Conversion rate optimisation", serviceType: "CRO", path: "/services", description: "Landing page speed fixes and A/B tests on headlines, offers and layouts." }),
];

export default function ServicesPage() {
  return (
    <main>
      <JsonLd data={schema} />
      <ServicesHero />
      <Fixes />
      <Levers />
      <Terms />
      <Cta />
      <Footer />
    </main>
  );
}
