import type { Metadata } from "next";
import Footer from "../components/Footer";
import ContactPanel from "./_components/ContactPanel";
import DeeperAudit from "./_components/DeeperAudit";
import HeroBooking from "./_components/HeroBooking";
import NextSteps from "./_components/NextSteps";
import JsonLd from "../components/JsonLd";
import { breadcrumbSchema } from "../schema";
import { pageMetadata } from "../seo";

export const metadata: Metadata = pageMetadata({
  title: "Book a Free 15-Minute Ad Audit Call | CACwise",
  description:
    "Pick a 15-minute slot for your free 20-point ad account audit and 3 ad concepts. Founder-led, no obligation.",
  path: "/book-call",
});

export default function BookCallPage() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Book a call", path: "/book-call" }])} />
      <HeroBooking />
      <NextSteps />
      <DeeperAudit />
      <ContactPanel />
      <Footer />
    </main>
  );
}
