"use client";

import { useEffect } from "react";
import { track } from "../lib/track";

/** Tracks the funnel: clicks on any audit/book-call link, and the hero form submit. */
export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (href === "/book-call" || href.startsWith("/book-call?")) {
        track("audit_cta_click", {
          link_text: (a.textContent ?? "").trim().slice(0, 60),
          page_path: window.location.pathname,
        });
      }
    };
    const onSubmit = (e: SubmitEvent) => {
      const f = e.target as HTMLFormElement | null;
      if (f?.getAttribute?.("action") === "/book-call") {
        track("audit_form_submit", { page_path: window.location.pathname });
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("submit", onSubmit);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("submit", onSubmit);
    };
  }, []);
  return null;
}
