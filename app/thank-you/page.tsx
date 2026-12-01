import type { Metadata } from "next";
import Footer from "../components/Footer";
import ContactPanel from "./_components/ContactPanel";
import DeeperAudit from "./_components/DeeperAudit";
import HeroBooking from "./_components/HeroBooking";
import NextSteps from "./_components/NextSteps";

export const metadata: Metadata = {
  title: "You’re in. Now book your call. — CACwise",
  description: "Pick a 30-minute slot and we’ll walk you through your audit.",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <main>
      <HeroBooking />
      <NextSteps />
      <DeeperAudit />
      <ContactPanel />
      <Footer />
    </main>
  );
}
