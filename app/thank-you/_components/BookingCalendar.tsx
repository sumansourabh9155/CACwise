"use client";

import { InlineWidget, useCalendlyEventListener } from "react-calendly";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

/** Inline Calendly booking. Also reports the booking as a conversion if ad tags are installed. */
export default function BookingCalendar({ url }: { url: string }) {
  useCalendlyEventListener({
    onEventScheduled: () => {
      window.dataLayer?.push({ event: "audit_booked" });
      window.fbq?.("track", "Schedule");
      window.gtag?.("event", "generate_lead", { event_category: "audit_call" });
    },
  });

  return (
    <div id="booking-calendar" className="-mx-2 overflow-hidden rounded-[18px] sm:mx-0">
      <InlineWidget
        url={url}
        styles={{ height: "700px", minWidth: "0", width: "100%" }}
        pageSettings={{
          backgroundColor: "ffffff",
          primaryColor: "ff4d00",
          textColor: "171717",
          hideEventTypeDetails: false,
          hideGdprBanner: true,
        }}
        iframeTitle="Book a 30-minute audit call"
      />
    </div>
  );
}
