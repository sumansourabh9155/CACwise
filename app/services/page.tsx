import type { Metadata } from "next";
import Cta from "../components/Cta";
import Footer from "../components/Footer";
import Fixes from "./_components/Fixes";
import ServicesHero from "./_components/Hero";
import Levers from "./_components/Levers";
import Terms from "./_components/Terms";

export const metadata: Metadata = {
  title: "Services | CACwise",
  description: "Everything it takes to lower your CAC: ads, creative, tracking and conversion, run every week.",
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      <Fixes />
      <Levers />
      <Terms />
      <Cta />
      <Footer />
    </main>
  );
}
