"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { InlineWidget, useCalendlyEventListener } from "react-calendly";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

/** Inline Calendly booking. Also reports the booking as a conversion if ad tags are installed. */
function Widget({ url }: { url: string }) {
  const raw = useSearchParams().get("site")?.trim() ?? "";
  const site = raw.replace(/^https?:\/\//i, "").replace(/[^a-z0-9.\-/_]/gi, "").slice(0, 60);
  useCalendlyEventListener({
    onEventScheduled: () => {
      window.gtag?.("event", "generate_lead", { method: "calendly", lead_type: "audit_call" });
      window.fbq?.("track", "Schedule");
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
        prefill={site ? { customAnswers: { a1: site } } : undefined}
        iframeTitle="Book a 30-minute audit call"
      />
    </div>
  );
}

export default function BookingCalendar({ url }: { url: string }) {
  return (
    <Suspense fallback={<div id="booking-calendar" className="h-[560px] rounded-[18px] bg-white" />}>
      <Widget url={url} />
    </Suspense>
  );
}
