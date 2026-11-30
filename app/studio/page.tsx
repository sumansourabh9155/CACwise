import type { Metadata } from "next";
import Footer from "../components/Footer";
import StudioHero from "./_components/StudioHero";
import { Build, Difference, Models, Stages, StudioCta } from "./_components/StudioSections";

export const metadata: Metadata = {
  title: "CACwise Studio — Design, build + AI",
  description:
    "Websites, apps, platforms and AI tools, designed and built by the team that runs growth. Everything we build launches ready to acquire customers.",
};

export default function StudioPage() {
  return (
    <main>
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
