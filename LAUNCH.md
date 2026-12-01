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
