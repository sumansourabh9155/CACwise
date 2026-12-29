/** Copy shared by the home and services pages. */
export const fixes = [
  {
    id: "tracking",
    name: "Tracking",
    title: "Every sale counted",
    text: "If Meta and Google can’t see your sales, they optimise toward the wrong people. We fix that first, in week 2.",
    cover: ["Meta Pixel + Conversions API, deduplicated", "Google Enhanced Conversions + GA4", "Clean UTM rules for every campaign", "Offline or CRM conversion uploads where it helps"],
    color: "#fd7140",
    shape: "ring",
    palette: "lilac",
  },
  {
    id: "creative",
    name: "Creative",
    title: "Fresh ads every week",
    text: "Meta now matches ads to people by reading the creative itself. Variety is the lever, so we ship distinct ideas, not five versions of one.",
    cover: ["A weekly creative sprint: brief, produce, launch", "Statics, customer-style (UGC) and creator videos", "Each test built around one new idea or angle", "Winners scaled, losers paused every Monday"],
    color: "#cfaafe",
    shape: "bloom",
    palette: "warm",
  },
  {
    id: "budget",
    name: "Budget",
    title: "Budget that can scale",
    text: "Dozens of tiny ad sets never get enough data to learn. We consolidate into a few broad campaigns that can take more spend.",
    cover: ["Simple, consolidated account structure", "Broad targeting, led by creative", "Google Search for high-intent demand", "Budget moved to winners against your break-even CAC"],
    color: "#d2ddd3",
    shape: "rise",
    palette: "mono",
  },
  {
    id: "conversion",
    name: "Conversion",
    title: "More orders per click",
    text: "More than half of mobile visits are abandoned when a page takes over 3 seconds. Faster pages and tested offers turn more paid clicks into customers.",
    cover: ["Landing page recommendations from day one", "Page speed fixes for mobile", "A/B tests on headlines, offers and layouts", "Email and WhatsApp follow-up reviewed"],
    color: "#f5f7f9",
    shape: "funnel",
    palette: "warm",
  },
] as const;

export const promises = [
  ["30 days", "Every creative delivered", "At least 8 new creatives a month. If month one’s aren’t live within 30 days, month one is free."],
  ["Fridays", "An update every week", "A 3-minute video or WhatsApp note: results, what we learned, what we test next."],
  ["100%", "Your accounts, your data", "We work inside your own Meta, Google and store accounts. Ad spend never passes through us."],
  ["3 mo", "Then leave any month", "A 3-month minimum to test properly, then month to month. The 3 founding brands can leave after their free 30 days."],
] as const;

/** The founding offer, worded the same way everywhere in this design. */
export const offerLine = "3 brands get 30 days with no management fee";
