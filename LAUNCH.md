# Before you run ads

Fill these in `app/site.ts` (anything left empty is hidden, never a dead link):

- `bookingUrl`: your Calendly event link. Until set, /book-call shows an email fallback instead of a calendar.
- `whatsapp`, `linkedin`, `founderLinkedin`: full URLs. Hidden in the footer / About until set.
- `url`: confirm the live domain (used for sitemap, social preview, canonical base).
- `offer`: spots / period of the give-back programme (changes copy everywhere).

Drop the founder photo at `public/img/about/founder.jpg` (shows automatically; a monogram is used until then).

Still needed (not in the code):
- Analytics: set `NEXT_PUBLIC_GA_ID` (GA4 measurement ID). `generate_lead` fires on a booked call or contact-form message; mark it as a key event in GA4.
- Lead capture: the hero form passes the website to /book-call?site=...; connect Calendly prefill / your CRM so it isn't lost.
- Confirm the claims: 24-hour reply, audit within 3 working days of the call, "month one is free" guarantee, 90-day no-fee give-back.
- Cookie banner: not needed for India-only traffic; add one before targeting the EU/UK.

## Contact form email
The form on /book-call posts to `/api/contact`, which sends via Resend. Set `RESEND_API_KEY` (and optionally
`CONTACT_TO`, `CONTACT_FROM`) in your host's environment (see `.env.example`). Until the key is set, the form
falls back to opening the visitor's email app. Verify your sending domain in Resend before using `hello@cacwise.com` as the sender.

## SEO
Built in: unique title/description/canonical per page, Open Graph + Twitter cards, JSON-LD (Organization, WebSite,
BreadcrumbList, FAQPage, Service, Article, WebApplication, Person), sitemap.xml, robots.txt, llms.txt, www redirect,
en-IN, CAC calculator and 4 guides. To do after launch:
- Add the site in Google Search Console (Domain property), submit https://www.cacwise.com/sitemap.xml, request indexing for the main pages.
  Set `NEXT_PUBLIC_GSC_VERIFICATION` only if you use the HTML-tag method (DNS verification needs no code).
- Same for Bing Webmaster Tools (`NEXT_PUBLIC_BING_VERIFICATION`).
- Create a Google Business Profile (service-area business) and fill `site.linkedin` / `site.whatsapp` so Organization `sameAs` is complete.
- Publish 2 guides a month; update `lastModified` dates in app/sitemap.ts.
