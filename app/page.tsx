import type { Metadata } from "next";
import Cta from "./components/Cta";
import FourFixes from "./components/FourFixes";
import Faq from "./components/Faq";
import { faqItems } from "./components/faq-data";
import JsonLd from "./components/JsonLd";
import { faqSchema } from "./schema";
import { pageMetadata } from "./seo";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import {
  AlsoFrom,
  FitNotAFit,
  GiveBackOffer,
  FourPromises,
  SoundFamiliar,
  ThreeSteps,
} from "./components/Sections";

export const metadata: Metadata = pageMetadata({
  title: "CACwise: Meta & Google Ads Agency That Lowers Your CAC",
  description:
    "Founder-led Meta & Google ads agency. We fix tracking, ship 8+ ad creatives a month and lower your CAC. Start with a free 20-point audit.",
  path: "/",
});

export default function Home() {
  return (
    <main>
      <JsonLd data={faqSchema(faqItems)} />
      <Hero />
      <SoundFamiliar />
      <ThreeSteps />
      <FourFixes />
      <FourPromises />
      <FitNotAFit />
      <GiveBackOffer />
      <AlsoFrom />
      <Faq />
      <Cta />
      <Footer />
    </main>
  );
}
