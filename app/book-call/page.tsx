import JsonLd from "../components/JsonLd";
import { pageMetadata } from "../seo";
import { breadcrumbSchema } from "../schema";
import type { Metadata } from "next";
import BookingCalendar from "./_components/BookingCalendar";
import SiteChip from "./_components/SiteChip";
import { site } from "../site";
import Glyph from "../_kit/Glyph";
import { Bar, C, h2, Label, Numbered, Ruled, split, Table, bleed, wrap } from "../_kit/kit";
import ContactForm from "./ContactForm";

export const metadata: Metadata = pageMetadata({
  title: "Book a Free 15-Minute Ad Audit Call | CACwise",
  description:
    "Pick a 15-minute slot for your free 20-point ad account audit and 3 ad concepts. Founder-led, no obligation.",
  path: "/book-call",
});

const growth = [
  ["Today: confirmation", "A calendar invite with your Google Meet link."],
  ["Before the call: our homework", "We review your live ads, site speed and landing pages."],
  ["On the call: first findings", "What we see in your ads and site, and what to fix first."],
  ["Within 3 working days: your audit", "20 checks with fixes, and 3 ad concepts you can run either way."],
] as const;

const studio = [
  ["Today: confirmation", "A calendar invite with your Google Meet link."],
  ["On the call: goals and users", "What you’re building, who it’s for, and how it will win customers."],
  ["Within days: written scope", "Scope, timeline and fee in writing, before you commit."],
] as const;

const ready = [
  ["Meta Ads Manager", "View-only access. We send the steps."],
  ["Google Ads and GA4", "View-only access."],
  ["Your numbers", "Average order value and gross margin."],
  ["Passwords", "Never send them. We never need them."],
] as const;

const sample = [
  ["Tracking · high impact", "Purchases are counted twice because Pixel and Conversions API aren’t deduplicated."],
  ["Creative · high impact", "Most live ads share one format, so Meta groups them and limits delivery."],
  ["Landing page · medium", "The product page takes over 3 seconds to load on 4G."],
  ["Structure · medium", "Budget is split across many small ad sets that never exit learning."],
] as const;

export default function TrialBookCall() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Book a call", path: "/book-call" }])} />
      <section className={bleed}>
        <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="h-[110px] overflow-hidden md:h-auto">
            <Glyph shape="funnel" palette="mono" rows={72} />
          </div>
          <div className="flex min-w-0 flex-col gap-5 px-4 py-6 md:px-[22px] md:py-10">
            <Label>Free audit call</Label>
            <h1 className="max-w-[640px] text-[40px] leading-[1.02] tracking-[-0.03em] md:text-[68px]">Book your free 15-minute audit call.</h1>
            <p className="max-w-[520px] text-[18px] leading-[1.45]">Pick a slot and we’ll walk you through our first findings, or talk scope if you’re planning a build.</p>
            <div className="flex flex-col items-start gap-3 [&_p>span]:!rounded-none [&_p]:!rounded-none [&_p]:!border-black">
              <SiteChip />
              <p className="text-[14px] leading-[1.6]">We reply within 24 hours. Your audit is ready within 3 working days of your call.</p>
            </div>
          </div>
        </div>
      </section>

      <Ruled label="Pick a 15-minute slot · Google Meet">
        <div className="[&_#booking-calendar]:!mx-0 [&_#booking-calendar]:!rounded-none">
          {site.bookingUrl ? (
            <BookingCalendar url={site.bookingUrl} />
          ) : (
            <div id="booking-calendar" className="flex h-[360px] flex-col items-center justify-center gap-3 px-4 text-center" style={{ background: C.paper }}>
              <p className="text-[20px]">Booking calendar</p>
              <p className="text-[14px]">Booking opens here shortly. Email us and we’ll find a time.</p>
              <a href={`mailto:${site.email}?subject=Free%20audit%20call`} className="text-[14px] underline">{site.email}</a>
            </div>
          )}
        </div>
        <p className="mt-4 text-[14px]">
          Can’t find a time?{" "}
          <a href={site.whatsapp || `mailto:${site.email}`} className="underline">{site.whatsapp ? "Message us on WhatsApp" : "Email us"}</a> and we’ll fit you in.
        </p>
      </Ruled>

      <Ruled label="What happens next">
        <div className={split}>
          <h2 className={h2}>You asked for<br />an audit</h2>
          <Numbered items={growth} />
        </div>
        <div className={`${split} mt-16`}>
          <h2 className={h2}>You asked about<br />a build</h2>
          <Numbered items={studio} />
        </div>
      </Ruled>

      <section className={`${bleed} py-3 md:py-10`}>
        <div className="p-4 py-10 md:p-[22px] md:py-16" style={{ background: C.lilac }}>
          <div className={split}>
            <h2 className={h2}>Want a deeper audit?<br />Have these ready</h2>
            <div>
              <Table head={["What", "Details"]} rows={ready} />
              <div className="mt-6">
                <Bar href="/services">See how we work</Bar>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Ruled label="Example audit">
        <div className={split}>
          <div>
            <h2 className={h2}>What your audit looks like</h2>
            <p className="mt-4 text-[15px]">An illustration, plus 3 ad concepts written for your product.</p>
          </div>
          <Table head={["Area", "Finding"]} rows={sample} />
        </div>
      </Ruled>

      <section id="contact" className="scroll-mt-20 pt-3 md:pt-10">
        <div className="bg-black py-12 text-white md:py-24">
          <div className={`${wrap} ${split}`}>
            <div>
              <h2 className={h2}>Prefer to write<br />to us?</h2>
              <p className="mt-4 max-w-[400px] text-[16px] leading-[1.6]">Questions, a build you’re planning, or just not ready to book a call? Send a note and a real person replies within 24 hours.</p>
              <ul className="mt-8 flex max-w-[400px] flex-col text-[16px]">
                <li className="border-t border-white/30"><a href={site.whatsapp} className="flex justify-between py-3 hover:underline">Chat on WhatsApp <span aria-hidden>→</span></a></li>
                <li className="border-t border-white/30"><a href={site.phoneHref} className="flex justify-between py-3 hover:underline">{site.phone} <span aria-hidden>→</span></a></li>
                <li className="border-y border-white/30"><a href={`mailto:${site.email}`} className="flex justify-between py-3 hover:underline">{site.email} <span aria-hidden>→</span></a></li>
              </ul>
            </div>
            <div className="max-w-[600px] text-black">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
