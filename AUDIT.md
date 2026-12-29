# CACwise site audit, 29 December 2026

Checked on the local build: 12 sitemap pages plus the 404. Laptop, tablet and phone widths.
Lenses: design critique, UX copy, SEO audit, brand review, lead routing.

## Verdict
The technical base is sound. The weak spots are **proof**, **booking friction** and **lead handling**.

## Passes
- Every page returns 200, has one H1, a unique title, a description and a canonical.
- No broken internal links or page anchors. Every sitemap page has at least 4 inbound links.
- Sitemap, robots.txt, structured data and security headers are present.
- No sideways scrolling at 360px or 768px. Text contrast passed 4.5:1 on the dark theme (Calendly's own box not measured).
- All visible form fields are labelled.

## Fix first (before spending on ads)
| # | Gap | Why it matters | Fix |
|---|-----|----------------|-----|
| 1 | No proof: no case study, result, testimonial, client logo or LinkedIn link | Visitors are asked to share ad accounts with a business they can't check | Add founder LinkedIn (`site.founderLinkedin`), one real example or past result, and say plainly the agency is new |
| 2 | Booking link is the Calendly profile (`calendly.com/cacwise`) | Extra click on "Free audit call" before any time slot shows | Set `NEXT_PUBLIC_CALENDLY_URL` to the event's own link |
| 3 | Calendly box is white on the dark site | Looks broken or bolted on; the dark colours we pass are not applied | Set colours in Calendly if your plan allows, or accept a white card |
| 4 | Booking flow not tested end to end | A silent failure loses every lead | Book one real slot; check invite, email and the analytics event |
| 5 | Privacy policy names HubSpot | No HubSpot connection exists in the code | Remove it, or connect it |
| 6 | "3 brands" offer has no end date or places left; `site.ts` says "this month" | Urgency reads as permanent | State a date or a count, and keep it true |

## Claims to check (legal and brand)
| Claim | Where | Risk | Suggestion |
|-------|-------|------|------------|
| "Rank on Google and get recommended by ChatGPT, Perplexity and Google AI answers" | Services | High: promises an outcome you don't control | "Work on your visibility in Google and AI answers" |
| "If month one's aren't live within 30 days, month one is free" | Home, Services, About | High: a guarantee with no written terms | Add short terms: what counts, what the client must supply |
| "Meta's Andromeda system groups look-alike ads and shows fewer of them" | Home | Medium: stated as fact, no source | Soften ("tends to treat") or link a source |
| "More than half of mobile visits are abandoned..." | Home, fixes, guide | Medium: an old Google study, not linked | Link it and give the year |
| "Amazon Ads" under Platforms we run | Home | Medium: not offered anywhere else | Remove, or add it to Services |

## Copy and design
| Issue | Where | Suggestion |
|-------|-------|------------|
| Offer line appears twice in the same banner | Bottom banner on Services, About | Drop it from the paragraph |
| "Margins are too thin to survive a 2.5x ROAS" | Home fit check | "You lose money if every ₹/$ of ads returns under 2.5 in sales" |
| "MER", "CRO", "UGC" jargon | Services, About | Spell out on first use everywhere |
| Home is very long (about 13,500px on a phone) | Home | Cut "The rest of the funnel" or merge it with Studio |
| Two audiences (ads buyers and app builds) compete | Home, book-call | Keep Studio off the home page's main path |
| Footer and menu links are 17-21px tall | All pages | Add vertical padding, about 40px targets |
| No "skip to content" link | All pages | Add one for keyboard users |

## SEO
| Severity | Finding | Fix |
|----------|---------|-----|
| High | Titles and keywords mention India targeting, but Home, Services and About never say "India"; prices are in $ | Choose the market, then match copy, currency and `areaServed` |
| Medium | Only 4 guides, all dated 2 December 2026 | One guide every 2 weeks; comparison and pricing topics are missing |
| Medium | No author name on guides (author is the organisation) | Byline with the founder, linked to About |
| Medium | No pricing page or price range | "Ads agency fees" page |
| Medium | No case study page | Add with the first client |
| Low | Calculator title is 61 characters | Shorten slightly |
| Low | 404 sends both `noindex` and `index, follow`, and points its canonical at Home | Set robots and canonical in `not-found.tsx` |
| Low | Every page shares one social image | Per-guide images |

Not done: keyword volumes, rankings, backlinks, competitors and Core Web Vitals. They need an SEO tool and the live site.

## Lead handling (routing)
Today a message is one email to one inbox, and a booking sits in Calendly. Nothing records or ranks leads.

| Gap | Fix |
|-----|-----|
| Booking asks nothing about ad spend, so under-$2,000 leads take call slots | Add required Calendly questions: website, monthly ad spend |
| The website typed in the bottom banner is only a prefill; it may be lost on the profile link (not verified) | Fix item 2, then test |
| No auto-reply to the sender | Send a short confirmation |
| No lead list or follow-up status | One sheet or CRM: date, source, spend, owner, next step |
| Email is the only copy of a message; rate limit resets on each server restart | Log to the sheet or CRM too |
| "Reply within 24 hours" with one owner | Phone alert for new messages; adjust the promise for weekends |

Suggested routing rule (one owner today):
| Lead | Action |
|------|--------|
| Over $10,000 | Reply the same day |
| $2,000-$10,000 | Book the audit call |
| Under $2,000 or not running ads | Send the guides and calculator, no call |
| Website, app or AI build | Discovery call, tracked separately |

## Before going live
- Commit `app/dark.css` and `public/img/mark-v2.svg` with the rest.
- On the host: `RESEND_API_KEY`, `CONTACT_TO`, and a verified `CONTACT_FROM` domain.
- Regenerate the Resend key, since it was pasted into chat.
- Confirm the promises are true: audit in 3 working days, review before the call, 8+ creatives a month.
