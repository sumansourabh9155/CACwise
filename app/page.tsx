import Cta from "./components/Cta";
import FourFixes from "./components/FourFixes";
import Faq from "./components/Faq";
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

export default function Home() {
  return (
    <main>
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
