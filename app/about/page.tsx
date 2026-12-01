import type { Metadata } from "next";
import Cta from "../components/Cta";
import Footer from "../components/Footer";
import AboutHero from "./_components/AboutHero";
import Founder from "./_components/Founder";
import HowWeWork from "./_components/HowWeWork";
import Promises from "./_components/Promises";
import Rules from "./_components/Rules";
import JsonLd from "../components/JsonLd";
import { ORG_ID, breadcrumbSchema } from "../schema";
import { pageMetadata } from "../seo";
import { site } from "../site";

export const metadata: Metadata = pageMetadata({
  title: "About CACwise: Founder-led Performance Marketing Agency",
  description:
    "Meet Arti Mahto and the founder-led team making every new customer cheaper to win, with Meta and Google ads, creative, tracking and a studio.",
  path: "/about",
});

const schema = [
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${site.url}/about`,
    name: "About CACwise",
    about: { "@id": ORG_ID },
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/about#arti-mahto`,
    name: "Arti Mahto",
    jobTitle: "Founder",
    image: `${site.url}/img/about/founder.jpg`,
    url: `${site.url}/about`,
    worksFor: { "@id": ORG_ID },
    knowsAbout: ["Performance marketing", "Customer acquisition cost", "Product design", "AI"],
    ...(site.founderLinkedin ? { sameAs: [site.founderLinkedin] } : {}),
  },
];

export default function AboutPage() {
  return (
    <main>
      <JsonLd data={schema} />
      <AboutHero />
      <Founder />
      <Rules />
      <HowWeWork />
      <div className="pb-[0px]">
        <Promises />
      </div>
      <Cta />
      <Footer />
    </main>
  );
}
