"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function Inner() {
  const raw = useSearchParams().get("site")?.trim();
  if (!raw) return null;
  // Show only a clean hostname-style value; never render raw user input as markup or a link.
  const site = raw.replace(/^https?:\/\//i, "").replace(/[^a-z0-9.\-/_]/gi, "").slice(0, 60);
  if (!site) return null;
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-[14px] py-[7px] text-[14px] text-ink">
      <span className="size-[8px] rounded-full bg-brand" />
      Audit for <b className="font-semibold">{site}</b>
    </p>
  );
}

export default function SiteChip() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
