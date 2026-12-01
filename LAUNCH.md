# Before you run ads

Fill these in `app/site.ts` (anything left empty is hidden, never a dead link):

- `bookingUrl`: your Calendly event link. Until set, /thank-you shows an email fallback instead of a calendar.
- `whatsapp`, `linkedin`, `founderLinkedin`: full URLs. Hidden in the footer / About until set.
- `url`: confirm the live domain (used for sitemap, social preview, canonical base).
- `offer`: spots / period of the give-back programme (changes copy everywhere).

Drop the founder photo at `public/img/about/founder.jpg` (shows automatically; a monogram is used until then).

Still needed (not in the code):
- Ad pixels: install Meta Pixel + Conversions API and Google tag. Fire the conversion on /thank-you (it is `noindex`).
- Lead capture: the hero form passes the website to /thank-you?site=...; connect Calendly prefill / your CRM so it isn't lost.
- Confirm the claims: 4-hour reply, 48-hour audit, "month one is free" guarantee, 90-day no-fee give-back.
- Cookie banner if you target EU/UK traffic.

## Contact form email
The form on /thank-you posts to `/api/contact`, which sends via Resend. Set `RESEND_API_KEY` (and optionally
`CONTACT_TO`, `CONTACT_FROM`) in your host's environment (see `.env.example`). Until the key is set, the form
falls back to opening the visitor's email app. Verify your sending domain in Resend before using `hello@cacwise.com` as the sender.
