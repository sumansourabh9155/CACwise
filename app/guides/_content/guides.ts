/**
 * Guide content as typed data. Inline markup supported in any text string:
 *   **bold**  and  [anchor text](/internal-path)
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title?: string; text: string }
  | { type: "table"; caption: string; headers: string[]; rows: string[][] }
  | { type: "example"; title: string; rows: [string, string][]; result?: string };

export type Section = { id: string; heading: string; blocks: Block[] };

export type Guide = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  published: string;
  updated: string;
  readingMinutes: number;
  summary: string;
  takeaways: string[];
  sections: Section[];
  related: string[];
};

const DATE = "2026-12-02";

export const guides: Guide[] = [
  /* ───────────────────────── 1. How to reduce CAC ───────────────────────── */
  {
    slug: "how-to-reduce-cac",
    title: "How to Reduce CAC: 9 Practical Fixes | CACwise",
    h1: "How to reduce customer acquisition cost (CAC): 9 practical fixes",
    description:
      "Nine practical ways to lower customer acquisition cost for ecommerce and D2C brands: tracking, creative, structure, landing pages, offers and retention.",
    published: DATE,
    updated: DATE,
    readingMinutes: 7,
    summary:
      "Nine fixes for ecommerce and D2C brands, in the order we would check them: tracking first, then creative, structure, landing page, offer, retention, channel mix and measurement.",
    takeaways: [
      "CAC falls when you improve conversion rate or reduce cost per click. Everything below does one of those, or fixes how you measure them.",
      "Fix tracking first. Optimising on bad data makes every later fix less reliable.",
      "Creative diversity and landing page speed usually move CAC more than bid or budget tweaks.",
      "Track blended CAC and new-customer CAC separately, or returning buyers will hide a rising cost.",
    ],
    related: ["break-even-roas-vs-cac", "meta-conversions-api-setup", "meta-andromeda-creative-testing"],
    sections: [
      {
        id: "what-cac-is",
        heading: "What CAC is, and what moves it",
        blocks: [
          {
            type: "p",
            text: "Customer acquisition cost is the total you spend to win new customers in a period, divided by the number of new customers you won. If you spent ₹3,00,000 on ads, creative and tools in a month and gained 400 new customers, your CAC is ₹750. You can work out your own number with our [CAC calculator](/cac-calculator).",
          },
          {
            type: "p",
            text: "Cost per click divided by conversion rate gives you cost per order. That is why only two things lower CAC: paying less for each visit, or converting more of the visits you pay for. The nine fixes below are all ways of doing one or the other, or of measuring them honestly. They are ordered by what we would check first in an account, not by glamour.",
          },
        ],
      },
      {
        id: "fix-tracking",
        heading: "1. Fix tracking before anything else",
        blocks: [
          {
            type: "p",
            text: "Ad platforms optimise towards the conversions they can see. If a share of your real orders never reach Meta or Google, the algorithm learns from a partial picture, and your reported CAC is wrong in both directions. Browser privacy features, ad blockers and iOS consent prompts all make browser-only pixels leak.",
          },
          {
            type: "p",
            text: "The fix is to send events from the server as well as the browser, deduplicate them, and check them against your store's real order count. Our guide to [Meta Conversions API setup](/guides/meta-conversions-api-setup) walks through it. If your store is on Shopify or WooCommerce, this is usually a few hours of work, not a project.",
          },
        ],
      },
      {
        id: "fix-creative",
        heading: "2. Ship more different creative, not more variations",
        blocks: [
          {
            type: "p",
            text: "Creative is the largest lever you control on Meta. A new colour or a re-cut of the same video tends to reach the same people with the same message. A new angle, such as a different problem, proof point or customer type, reaches people the old ads did not.",
          },
          {
            type: "ul",
            items: [
              "Plan by concept (the idea and angle), then add two or three hook variants per concept.",
              "Mix formats: a founder video, a customer testimonial, a static comparison, a short product demo.",
              "Retire ads when frequency climbs and conversion rate drops, not on a calendar.",
            ],
          },
          {
            type: "p",
            text: "We cover how to structure this in [Meta Andromeda and creative testing](/guides/meta-andromeda-creative-testing).",
          },
        ],
      },
      {
        id: "fix-structure",
        heading: "3. Simplify account structure",
        blocks: [
          {
            type: "p",
            text: "Accounts that split a modest budget across many campaigns and ad sets starve each one of conversion data. A lean structure is easier to learn from: one prospecting campaign, one or two ad sets, several concepts inside, plus a small retargeting layer.",
          },
          {
            type: "p",
            text: "On Google, the same logic applies. Group search terms by intent, keep brand and non-brand apart so brand clicks do not flatter your numbers, and judge Performance Max by new-customer orders, not by total conversions it claims. If you want help restructuring, see our [ads and tracking services](/services).",
          },
        ],
      },
      {
        id: "fix-landing-page",
        heading: "4. Speed up and sharpen the landing page",
        blocks: [
          {
            type: "p",
            text: "Most ad traffic arrives on a phone. Google has reported that over half of mobile visits are abandoned if a page takes longer than three seconds to load, so you pay for clicks that never see your product. Compress images, drop unused apps and scripts, and test on a mid-range Android phone on mobile data, not on office Wi-Fi.",
          },
          {
            type: "p",
            text: "Then look at what the page says. The headline should match the ad that sent the visitor. Price, delivery time, return policy and reviews should be visible without scrolling far. A product page that answers the first three objections will convert better than a generic collection page, and a one percentage point lift in conversion rate cuts CAC far more than a lower bid would.",
          },
        ],
      },
      {
        id: "fix-offer",
        heading: "5. Make the offer easier to say yes to",
        blocks: [
          {
            type: "p",
            text: "Deep discounts lower CAC in the short run and can damage margin and repeat behaviour. Try removing risk before cutting price: easy returns, cash on delivery where your category needs it, a trial size, a starter bundle or a clear guarantee you can honour.",
          },
          {
            type: "p",
            text: "Test one offer change at a time, and judge it on contribution margin per order, not conversion rate alone. A bundle that lifts order value can lower CAC per rupee of margin even if conversion rate is flat.",
          },
        ],
      },
      {
        id: "fix-retention",
        heading: "6. Use email and WhatsApp to lift repeat purchases",
        blocks: [
          {
            type: "p",
            text: "Retention does not lower CAC directly, but it lets you afford a higher one. If a customer buys again, the first order does not need to cover your full ad cost. Set up the basics: abandoned cart and browse flows, a post-purchase sequence, replenishment reminders for consumables and a win-back flow for lapsed buyers.",
          },
          {
            type: "p",
            text: "On WhatsApp, use approved templates and collect opt-in properly. Recovering even a modest share of abandoned checkouts is cheaper than buying a new click.",
          },
        ],
      },
      {
        id: "fix-channel-mix",
        heading: "7. Rebalance the channel mix",
        blocks: [
          {
            type: "p",
            text: "Meta is often where D2C brands find new buyers, and Google captures people already searching. Brands that lean only on retargeting and branded search look efficient while their new-customer pool shrinks. Check how much of your spend reaches people who have never bought, and whether branded search is claiming credit for orders that would have happened anyway.",
          },
          {
            type: "p",
            text: "Add a channel when the current one is saturated at a good CAC, not because it is trending. YouTube, creators, marketplaces and SEO each have a different cost and a different time to payback.",
          },
        ],
      },
      {
        id: "fix-measurement",
        heading: "8. Measure blended CAC and new-customer CAC",
        blocks: [
          {
            type: "p",
            text: "Platform ROAS counts what the platform can attribute. It does not tell you what happened to the business. Track three numbers weekly from your own store data:",
          },
          {
            type: "ul",
            items: [
              "**Blended CAC**: total marketing spend divided by all new customers.",
              "**New-customer CAC**: acquisition spend divided by first-time buyers only.",
              "**MER (marketing efficiency ratio)**: total revenue divided by total marketing spend.",
            ],
          },
          {
            type: "p",
            text: "If platform ROAS looks fine but blended CAC is climbing, you are probably paying to reach existing customers. Our guide to [break-even ROAS vs CAC](/guides/break-even-roas-vs-cac) shows how to turn these into a profit decision.",
          },
        ],
      },
      {
        id: "fix-cadence",
        heading: "9. Build a weekly test cadence",
        blocks: [
          {
            type: "p",
            text: "The last fix is a habit. Pick one hypothesis per week, whether a new angle, a landing page change or an offer, write down what result would make you keep it, and review on the same day each week. Accounts improve through many small decisions that stick, not through one rebuild.",
          },
          {
            type: "callout",
            title: "Where to start",
            text: "If you can only do three things this month: verify your tracking against actual orders, launch two genuinely new creative concepts, and check your landing page speed on a phone. If you would like a second pair of eyes on all three, [book a free audit call](/book-call).",
          },
        ],
      },
    ],
  },

  /* ───────────────────── 2. Meta Conversions API ───────────────────── */
  {
    slug: "meta-conversions-api-setup",
    title: "Meta Conversions API (CAPI) Setup Guide | CACwise",
    h1: "Meta Conversions API (CAPI) setup: why Meta under-counts your sales and how to fix it",
    description:
      "Why the Meta Pixel misses sales, how the Conversions API fixes it, how event_id deduplication works, and how to test your setup with Test Events.",
    published: DATE,
    updated: DATE,
    readingMinutes: 6,
    summary:
      "Why browser-only tracking under-counts orders, how server events and deduplication work, the main set-up routes for Shopify, WooCommerce and GTM, and how to test.",
    takeaways: [
      "The Pixel runs in the browser and can be blocked. The Conversions API sends the same events from your server, so fewer sales go missing.",
      "Running both is the recommended set-up, as long as you deduplicate with a matching event_name and event_id.",
      "Event Match Quality improves when you send more customer parameters, hashed where required.",
      "Always verify in Test Events and compare Meta's purchase count with your store's order count.",
    ],
    related: ["how-to-reduce-cac", "break-even-roas-vs-cac", "meta-andromeda-creative-testing"],
    sections: [
      {
        id: "why-undercount",
        heading: "Why Meta under-counts your sales",
        blocks: [
          {
            type: "p",
            text: "The Meta Pixel is JavaScript that runs in the visitor's browser. When that script is blocked, delayed or cannot read cookies, the purchase never reaches Meta. Ad blockers, browsers that restrict tracking, in-app browsers and iOS privacy choices all contribute. The result is that Meta reports fewer purchases than your store recorded.",
          },
          {
            type: "p",
            text: "That matters beyond reporting. Meta's delivery system learns from the conversions it receives. Fewer signals mean weaker optimisation, and your cost per purchase in Ads Manager looks worse than it is. The Conversions API (CAPI) is Meta's route for sending events directly from your server, so a blocked browser no longer means a lost event.",
          },
        ],
      },
      {
        id: "pixel-vs-capi",
        heading: "Pixel vs Conversions API",
        blocks: [
          {
            type: "table",
            caption: "How the Meta Pixel and the Conversions API compare",
            headers: ["", "Meta Pixel", "Conversions API"],
            rows: [
              ["Where it runs", "Visitor's browser", "Your server or a partner platform"],
              ["Affected by ad blockers", "Yes", "No, it does not depend on the browser"],
              ["Can send offline or CRM events", "No", "Yes"],
              ["Needs development", "Low", "Low to moderate, depending on the route"],
            ],
          },
          {
            type: "p",
            text: "Meta's own guidance is to use both together, which it calls a redundant set-up. The Pixel captures browser signals such as the click ID cookie and page context. The server captures what the browser misses. Because the same purchase can arrive twice, you need deduplication.",
          },
        ],
      },
      {
        id: "deduplication",
        heading: "Deduplication with event_id",
        blocks: [
          {
            type: "p",
            text: "When a browser event and a server event describe the same action, Meta matches them using the **event_name** and **event_id**. If both match, Meta counts one event. If the event_id is missing or different, you can double count purchases and inflate your ROAS. Meta documents that deduplication works for events received within a limited window, so send server events promptly.",
          },
          {
            type: "ul",
            items: [
              "Generate one unique ID per action, for example the order number for a Purchase.",
              "Pass the same value as event_id in the Pixel call and in the server payload.",
              "Keep event_name identical, including capitalisation: Purchase is not purchase.",
            ],
          },
        ],
      },
      {
        id: "match-quality",
        heading: "Event Match Quality: sending better customer data",
        blocks: [
          {
            type: "p",
            text: "Meta uses customer parameters to match an event to a person. Events Manager shows an Event Match Quality score per event, and more and better parameters generally raise it. Useful ones include email, phone number, first and last name, city, state, postcode and country, an external ID, the client IP address and user agent, and the browser's fbp and fbc cookie values.",
          },
          {
            type: "p",
            text: "Personal fields such as email and phone must be normalised (trimmed, lower-cased, phone in international format) and then hashed with SHA-256 before sending. The IP address, user agent, fbp and fbc are sent as they are. Most apps and partner integrations do this for you, which is a good reason to use one.",
          },
        ],
      },
      {
        id: "setup-options",
        heading: "Set-up options at a high level",
        blocks: [
          {
            type: "h3",
            text: "Shopify",
          },
          {
            type: "p",
            text: "Meta's Facebook and Instagram sales channel connects your Pixel and can send server events. Check that data sharing is set to the highest level offered and that the Pixel is not also hard-coded in your theme, which causes duplicates.",
          },
          {
            type: "h3",
            text: "WooCommerce",
          },
          {
            type: "p",
            text: "Meta's Facebook for WooCommerce plugin supports server events. Confirm the plugin version, advanced matching settings and that no second Pixel plugin is active.",
          },
          {
            type: "h3",
            text: "Google Tag Manager server-side",
          },
          {
            type: "p",
            text: "A server-side GTM container receives events from your web container and forwards them to Meta, usually on a subdomain you control. It gives the most flexibility and lets you reuse the same data for Google Ads, but it needs hosting, which has a running cost, and careful maintenance. Meta also offers a managed Conversions API Gateway for teams without development resources.",
          },
          {
            type: "p",
            text: "If you would rather not do this yourself, our [conversion tracking service](/services) covers all three routes.",
          },
        ],
      },
      {
        id: "testing",
        heading: "How to test your set-up",
        blocks: [
          {
            type: "ol",
            items: [
              "Open Events Manager, choose your dataset (Pixel), and go to the Test Events tab.",
              "Copy the test event code and add it to your server events, or use your integration's test mode.",
              "Visit your store and run a real test journey: view a product, add to cart, begin checkout and place a test order.",
              "Confirm each event appears twice, once as Browser and once as Server, and that it is marked as deduplicated.",
              "Check the parameters: value, currency, event_id and customer fields should be present and correct.",
              "Remove the test code. Then, after a few days, compare Meta's purchase count with your store's order count for the same period.",
            ],
          },
          {
            type: "callout",
            title: "Expect a gap, not a match",
            text: "Meta reports attributed conversions, so the numbers will not equal your store total. What you want to see is the gap narrowing after CAPI goes live, and no sudden jump above your real order count, which would signal duplicates.",
          },
        ],
      },
      {
        id: "mistakes",
        heading: "Common mistakes",
        blocks: [
          {
            type: "ul",
            items: [
              "**Missing or mismatched event_id**, which causes double counting or no deduplication.",
              "**Two Pixels firing**, one from the theme and one from an app.",
              "**Unhashed or badly formatted personal data**, which Meta cannot match.",
              "**Wrong value or currency**, or sending GST-inclusive value when you judge profit on net revenue.",
              "**Purchase firing on page reload** of the thank-you page.",
              "**Sending stale events**, since Meta rejects events outside its accepted time window.",
              "**Forgetting the client IP and user agent**, which are required for website events from the server.",
            ],
          },
          {
            type: "p",
            text: "Once tracking is clean, you can trust your numbers enough to act on them. Start with [how to reduce CAC](/guides/how-to-reduce-cac), then see whether you are profitable at your [break-even ROAS](/guides/break-even-roas-vs-cac). Platform requirements change, so check Meta's current documentation as of 2026 before you build.",
          },
        ],
      },
    ],
  },

  /* ───────────────────── 3. Andromeda creative testing ───────────────────── */
  {
    slug: "meta-andromeda-creative-testing",
    title: "Meta Andromeda Creative Testing Guide | CACwise",
    h1: "Meta Andromeda and ad creative: how to test creative that doesn't get grouped together",
    description:
      "What Meta's Andromeda ad retrieval system means for creative: why concepts beat variations, how many to test and how to run a weekly creative sprint.",
    published: DATE,
    updated: DATE,
    readingMinutes: 7,
    summary:
      "What is publicly known about Andromeda, why diverse creative concepts matter more than small variations, and a weekly sprint structure for testing and reading results.",
    takeaways: [
      "Andromeda is Meta's ad-retrieval system. Meta has said little about its inner workings, so treat advice as informed practice, not rules.",
      "Test concepts (distinct angles and formats), not re-cuts of one ad.",
      "A weekly sprint of three to five new concepts is a sensible starting point for most accounts, depending on budget.",
      "Judge results on cost per purchase and contribution, with hook and hold rates as early signals.",
    ],
    related: ["how-to-reduce-cac", "meta-conversions-api-setup", "break-even-roas-vs-cac"],
    sections: [
      {
        id: "what-is-andromeda",
        heading: "What Andromeda is, and what is publicly known",
        blocks: [
          {
            type: "p",
            text: "Andromeda is the name Meta gave to its ad retrieval system. In late 2024 Meta published an engineering post describing it as a next-generation retrieval engine, built on new hardware and models, that helps pick a smaller set of relevant ads from a very large pool before later stages rank them. Meta presented it as part of the machinery behind its automated ad products.",
          },
          {
            type: "p",
            text: "That is roughly the extent of what Meta has said in public. It has not published rules about how it treats similar creatives, so everything beyond this is practitioner inference. We state it as such, and the details may change after this guide was written in 2026.",
          },
        ],
      },
      {
        id: "why-diversity",
        heading: "Why creative diversity matters",
        blocks: [
          {
            type: "p",
            text: "Many advertisers report that when several ads look and sound alike, they tend to behave like one ad: spend concentrates on a few, and the rest get little delivery. Whether or not Meta literally groups them, the practical lesson is the same. Ads that differ in message, format and audience appeal give the system more distinct options to match to different people. Ads that differ in a headline or a background colour give it one option, repeated.",
          },
          {
            type: "p",
            text: "So the unit of testing should be the concept. A concept is a distinct idea: the problem you lead with, the proof you use, the person you show, or the format that carries the story.",
          },
          {
            type: "table",
            caption: "Variation versus new concept, with examples for a skincare brand",
            headers: ["Change", "Counts as", "Example"],
            rows: [
              ["New text overlay on the same video", "Variation", "Same demo, headline changed from “Glow in 14 days” to “See the difference”"],
              ["Different background colour on a static", "Variation", "Same product image, orange instead of cream"],
              ["Different problem led with", "New concept", "Acne scars versus dullness, shown by different people"],
              ["Different proof", "New concept", "Dermatologist explainer versus customer review montage"],
              ["Different format and story", "New concept", "Founder talking-head versus unboxing versus comparison static"],
            ],
          },
        ],
      },
      {
        id: "how-many",
        heading: "How many concepts to test",
        blocks: [
          {
            type: "p",
            text: "There is no official number. A practical guide is to have enough live concepts that no single ad carries the account, while keeping budget per concept high enough to learn something. Meta has long said that ad sets generally need around 50 optimisation events a week to exit the learning phase, so budget should be sized to your target cost per purchase, not to the number of ads you would like to run.",
          },
          {
            type: "ul",
            items: [
              "**Smaller budgets**: two or three concepts per week, one ad set, a few hook variants each.",
              "**Mid budgets**: three to five new concepts per week alongside proven winners.",
              "**Larger budgets**: more concepts, but only as many as your team can make well.",
            ],
          },
          {
            type: "p",
            text: "Depth beats volume. Five weak concepts teach you less than three sharp ones built on real customer language from reviews, support chats and sales calls.",
          },
        ],
      },
      {
        id: "weekly-sprint",
        heading: "A weekly creative sprint",
        blocks: [
          {
            type: "ol",
            items: [
              "**Monday: review.** Look at last week's concepts. Note which angles, hooks and formats won and which failed, and why you think so.",
              "**Tuesday: brief.** Write three to five new concepts. Each gets an angle, a proof point, a format and two or three hook options.",
              "**Wednesday and Thursday: produce.** Shoot, edit and design. Keep production simple. A clear idea on a phone camera often beats a polished ad with no idea.",
              "**Friday: launch.** Upload with clear naming that records concept, angle, format and hook, so you can analyse by theme later.",
              "**Weekend: leave it alone.** Resist cutting ads after a day. Early data is noisy.",
            ],
          },
          {
            type: "p",
            text: "This rhythm is what we run inside our [growth service](/services). It also depends on clean data, so check your [Conversions API set-up](/guides/meta-conversions-api-setup) first.",
          },
        ],
      },
      {
        id: "reading-results",
        heading: "How to read the results",
        blocks: [
          {
            type: "p",
            text: "Look at early signals first, then the money.",
          },
          {
            type: "ul",
            items: [
              "**Hook rate**: the share of impressions that watch the first few seconds. It tells you if the opening works. Definitions vary, so use the same one every time.",
              "**Hold rate or average watch time**: whether people stay after the hook.",
              "**Outbound CTR and CPM**: whether the ad earns clicks at a sensible price.",
              "**Cost per purchase and new-customer CAC**: the only verdict that counts.",
            ],
          },
          {
            type: "p",
            text: "Give each concept enough spend before judging it. A common rule of thumb among media buyers is two to three times your target cost per purchase, but that is a heuristic, not a law. Group results by angle and format, not only by individual ad, because a winning theme can show up across several ads with small samples.",
          },
          {
            type: "callout",
            title: "Do not confuse delivery with performance",
            text: "If one ad takes most of the spend, that tells you what Meta chose to show, not that the others are bad. Check cost per purchase on the ads that did get spend, and judge profit against your [break-even ROAS](/guides/break-even-roas-vs-cac).",
          },
          {
            type: "p",
            text: "For the wider picture of where creative sits among the other levers, read our guide on [how to reduce CAC](/guides/how-to-reduce-cac).",
          },
        ],
      },
    ],
  },

  /* ───────────────────── 4. Break-even ROAS vs CAC ───────────────────── */
  {
    slug: "break-even-roas-vs-cac",
    title: "Break-Even ROAS vs CAC Explained | CACwise",
    h1: "Break-even ROAS vs CAC: how to know if your ads are actually profitable",
    description:
      "Learn the break-even ROAS formula and how it relates to CAC, contribution margin and MER, with worked examples in rupees and dollars.",
    published: DATE,
    updated: DATE,
    readingMinutes: 7,
    summary:
      "The formulas for break-even ROAS, CAC, contribution margin and MER, with worked rupee and dollar examples, so you can tell profit from vanity metrics.",
    takeaways: [
      "Break-even ROAS = 1 ÷ margin, where margin is the share of revenue left after all variable costs except ads.",
      "Use contribution margin, not gross margin, if you can. It includes shipping, payment fees and returns.",
      "Compare CAC with contribution per order for a first-order view, and with lifetime contribution for the long view.",
      "MER and new-customer CAC show what platform ROAS hides.",
    ],
    related: ["how-to-reduce-cac", "meta-conversions-api-setup", "meta-andromeda-creative-testing"],
    sections: [
      {
        id: "definitions",
        heading: "The four numbers",
        blocks: [
          {
            type: "ul",
            items: [
              "**ROAS** (return on ad spend) = revenue from ads ÷ ad spend. A ROAS of 3 means ₹3 of revenue for every ₹1 spent.",
              "**CAC** = acquisition spend ÷ new customers acquired.",
              "**Contribution margin** = revenue − all variable costs per order (product cost, shipping, packaging, payment fees, returns and refunds), before ad spend and fixed costs.",
              "**MER** (marketing efficiency ratio) = total revenue ÷ total marketing spend, across all channels and all customers.",
            ],
          },
          {
            type: "p",
            text: "ROAS and CAC look at the same spend from two sides. ROAS asks how much revenue came back. CAC asks how much each new customer cost. Neither tells you if you made money until you compare it with your margin.",
          },
        ],
      },
      {
        id: "break-even-formula",
        heading: "The break-even ROAS formula",
        blocks: [
          {
            type: "p",
            text: "Break-even ROAS is the ROAS at which your ad spend equals the margin you earn, so profit on that order is zero. The formula is:",
          },
          {
            type: "callout",
            title: "Break-even ROAS = 1 ÷ margin",
            text: "Use margin as a decimal. A 40% margin is 0.40, so break-even ROAS is 1 ÷ 0.40 = 2.5. You must earn ₹2.50 of revenue for each ₹1 of ad spend just to cover costs.",
          },
          {
            type: "table",
            caption: "Break-even ROAS at different margins",
            headers: ["Margin", "Break-even ROAS"],
            rows: [
              ["20%", "5.00"],
              ["25%", "4.00"],
              ["30%", "3.33"],
              ["40%", "2.50"],
              ["50%", "2.00"],
              ["60%", "1.67"],
              ["70%", "1.43"],
            ],
          },
          {
            type: "p",
            text: "Which margin you use decides how honest the answer is. Gross margin (price minus product cost) is the simplest. Contribution margin is better because it also removes shipping, payment gateway fees and returns. For India, remember that a price shown to customers usually includes GST. At 18%, a ₹1,180 price is ₹1,000 before tax, so calculate margin on the ex-GST figure. Rates differ by product, so check yours.",
          },
        ],
      },
      {
        id: "example-inr",
        heading: "Worked example in rupees",
        blocks: [
          {
            type: "example",
            title: "A D2C brand with an average order value of ₹1,500 (ex-GST)",
            rows: [
              ["Selling price (ex-GST)", "₹1,500"],
              ["Product cost", "₹600"],
              ["Shipping and packaging", "₹100"],
              ["Payment gateway fee (2%)", "₹30"],
              ["Contribution before ads", "₹1,500 − ₹600 − ₹100 − ₹30 = ₹770"],
              ["Contribution margin", "₹770 ÷ ₹1,500 = 51.3%"],
              ["Break-even ROAS", "₹1,500 ÷ ₹770 = 1.95"],
            ],
            result: "Break-even CAC on a first order is ₹770. Any new customer costing more than that loses money on the first order.",
          },
          {
            type: "p",
            text: "Now check a real month. Say you spend ₹1,00,000 on ads and Meta attributes ₹2,40,000 in revenue, which is 160 orders at ₹1,500.",
          },
          {
            type: "example",
            title: "Was that month profitable?",
            rows: [
              ["ROAS", "₹2,40,000 ÷ ₹1,00,000 = 2.4 (above 1.95)"],
              ["CAC", "₹1,00,000 ÷ 160 = ₹625 (below ₹770)"],
              ["Profit per order", "₹770 − ₹625 = ₹145"],
              ["Total profit before fixed costs", "160 × ₹145 = ₹23,200"],
            ],
            result: "Cross-check: 160 × ₹770 = ₹1,23,200 contribution, minus ₹1,00,000 ad spend = ₹23,200. Both routes agree.",
          },
          {
            type: "p",
            text: "Returns and cash-on-delivery refusals change this picture. If a meaningful share of orders come back, subtract their lost revenue and return shipping from contribution, or your break-even ROAS will be too low.",
          },
        ],
      },
      {
        id: "target-roas",
        heading: "From break-even to a target ROAS",
        blocks: [
          {
            type: "p",
            text: "Break-even is a floor, not a goal. To earn a profit after ads, subtract the profit you want from the margin before inverting it. Take a product with a 40% margin and a wish to keep 10% of revenue as profit after ads:",
          },
          {
            type: "example",
            title: "Target ROAS for 10% profit after ads at a 40% margin",
            rows: [
              ["Margin left to spend on ads", "40% − 10% = 30%"],
              ["Target ROAS", "1 ÷ 0.30 = 3.33"],
              ["Check on ₹3,33,333 revenue", "Contribution ₹1,33,333, ad spend ₹1,00,000, profit ₹33,333 = 10%"],
            ],
          },
        ],
      },
      {
        id: "mer-new-customer",
        heading: "Why MER and new-customer CAC matter",
        blocks: [
          {
            type: "p",
            text: "Platform ROAS tells you what a platform claims. MER uses your own totals, so it cannot be inflated by two platforms taking credit for one sale. New-customer CAC strips out returning buyers, who cost far less to win. Here is how they can disagree.",
          },
          {
            type: "example",
            title: "A month where MER looks healthy but new customers lose money",
            rows: [
              ["Average order value and margin", "₹2,000 at 40%, so contribution is ₹800 per order"],
              ["Total revenue and marketing spend", "₹10,00,000 and ₹2,50,000"],
              ["MER", "₹10,00,000 ÷ ₹2,50,000 = 4.0 (break-even is 2.5)"],
              ["New customers", "300 orders, ₹6,00,000"],
              ["Returning customers", "200 orders, ₹4,00,000"],
              ["New-customer CAC", "₹2,50,000 ÷ 300 = ₹833 (assuming all spend is acquisition)"],
              ["First-order result", "₹800 contribution − ₹833 CAC = about −₹33 per new customer"],
            ],
            result: "Total profit is still positive: 500 orders × ₹800 = ₹4,00,000, minus ₹2,50,000 spend = ₹1,50,000. New customers lost ₹10,000 on first orders (300 × −₹33.33), returning customers contributed ₹1,60,000.",
          },
          {
            type: "p",
            text: "That is fine if new customers go on to buy again, but you should know it. The honest question is whether your repeat rate pays back a CAC above first-order contribution, and how long that takes. This is why retention is part of [how to reduce CAC](/guides/how-to-reduce-cac).",
          },
        ],
      },
      {
        id: "dollar-example",
        heading: "The same logic in dollars",
        blocks: [
          {
            type: "example",
            title: "A US-facing store with a $60 order",
            rows: [
              ["Price", "$60.00"],
              ["Product cost (30%)", "$18.00"],
              ["Shipping", "$8.00"],
              ["Payment fees (3%)", "$1.80"],
              ["Contribution before ads", "$60 − $18 − $8 − $1.80 = $32.20"],
              ["Contribution margin", "$32.20 ÷ $60 = 53.7%"],
              ["Break-even ROAS", "$60 ÷ $32.20 = 1.86"],
            ],
            result: "If you pay $28 to acquire a customer, you keep about $4.20 on the first order. If you pay $35, you lose $2.80.",
          },
          {
            type: "p",
            text: "Platform-reported numbers also depend on the attribution window you use, and platforms have been changing the windows they offer, so check what your account is set to as of 2026. Clean server-side data helps too; see our [Conversions API guide](/guides/meta-conversions-api-setup).",
          },
        ],
      },
      {
        id: "use-it",
        heading: "How to use this",
        blocks: [
          {
            type: "ol",
            items: [
              "Work out your contribution margin per order, including shipping, fees and returns.",
              "Calculate break-even ROAS and break-even CAC, then set a target above them.",
              "Review weekly: ROAS and CAC from platforms, then MER and new-customer CAC from your store.",
              "Add lifetime value only once you have real repeat data, and use a conservative payback window.",
            ],
          },
          {
            type: "p",
            text: "You can plug your own figures into our [CAC calculator](/cac-calculator). If the numbers say you are close to break-even, [get a free audit](/book-call) and we will point to where the account is leaking. Our [services page](/services) shows how we work.",
          },
        ],
      },
    ],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
