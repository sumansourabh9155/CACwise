"use client";

import { useEffect, useState } from "react";

/** Shows the visitor's current month once the page has loaded ("December"); "this month" until then. */
export default function CurrentMonth({ fallback = "this month" }: { fallback?: string }) {
  const [month, setMonth] = useState<string | null>(null);
  useEffect(() => {
    setMonth(new Date().toLocaleString("en-US", { month: "long" }));
  }, []);
  return <>{month ?? fallback}</>;
}
