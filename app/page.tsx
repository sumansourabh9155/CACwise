import Cta from "./components/Cta";
import FourFixes from "./components/FourFixes";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import {
  AlsoFrom,
  FitNotAFit,
  FoundingOffer,
  FourPromises,
  SoundFamiliar,
  ThreeSteps,
} from "./components/Sections";

export default function Home() {
  return (
    <main>
      <Hero />
      <SoundFamiliar />
      <ThreeSteps />
      <FourFixes />
      <FourPromises />
      <FitNotAFit />
      <FoundingOffer />
      <AlsoFrom />
      <Faq />
      <Cta />
      <Footer />
    </main>
  );
}
