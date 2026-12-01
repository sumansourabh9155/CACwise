import type { Metadata } from "next";
import Footer from "../components/Footer";
import StudioHero from "./_components/StudioHero";
import { Build, Difference, Models, Stages, StudioCta } from "./_components/StudioSections";
import JsonLd from "../components/JsonLd";
import { breadcrumbSchema, serviceSchema } from "../schema";
import { pageMetadata } from "../seo";

export const metadata: Metadata = pageMetadata({
  title: "Website, App & AI Development Studio | CACwise Studio",
  description:
    "Websites, online stores, apps and AI tools designed and built launch-ready, with tracking, speed and SEO set up. Founder-led studio from CACwise.",
  path: "/studio",
});

const schema = [
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Studio", path: "/studio" },
  ]),
  serviceSchema({ name: "Website and online store development", serviceType: "Web development", path: "/studio", description: "Marketing sites, Shopify, WooCommerce and custom stores built to convert paid and organic traffic." }),
  serviceSchema({ name: "AI and automation development", serviceType: "AI development", path: "/studio", description: "AI agents, chatbots, LLM integrations and workflow automation that qualify leads and reply in seconds." }),
  serviceSchema({ name: "UI/UX and product design", serviceType: "Product design", path: "/studio", description: "Research, flows, prototypes and design systems designed around how customers are won." }),
];

export default function StudioPage() {
  return (
    <main>
      <JsonLd data={schema} />
      <StudioHero />
      <Build />
      <Difference />
      <Stages />
      <Models />
      <StudioCta />
      <Footer />
    </main>
  );
}
