import type { Metadata } from "next";
import Cta from "../components/Cta";
import Footer from "../components/Footer";
import AboutHero from "./_components/AboutHero";
import Founder from "./_components/Founder";
import HowWeWork from "./_components/HowWeWork";
import Promises from "./_components/Promises";
import Rules from "./_components/Rules";

export const metadata: Metadata = {
  title: "About | CACwise",
  description: "CACwise makes every new customer cheaper to win. Meet the founder and see how we work.",
};

export default function AboutPage() {
  return (
    <main>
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
