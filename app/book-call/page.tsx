import type { Metadata } from "next";
import Footer from "../components/Footer";
import ContactPanel from "./_components/ContactPanel";
import DeeperAudit from "./_components/DeeperAudit";
import HeroBooking from "./_components/HeroBooking";
import NextSteps from "./_components/NextSteps";

export const metadata: Metadata = {
  title: "Book your free audit call | CACwise",
  description: "Pick a 30-minute slot and we’ll walk you through your audit.",
  alternates: { canonical: "/book-call" },
};

export default function BookCallPage() {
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
