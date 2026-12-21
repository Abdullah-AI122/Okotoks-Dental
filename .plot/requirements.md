# Requirements: Okotoks Dental website revamp

Source of truth for what must be built. From the client's mockup brief (17 Dec 2026) and the site audit (15 Dec 2026).

| File | Use it for |
| --- | --- |
| `summary.md` | Short, plain-language overview |
| `requirements.md` | What must be built, and the checks it must pass |
| `skills.md` | How to build it: design, copy, media and code rules |
| `reference.md` | Verified facts, links, photos, bios, fees, reference sites |
| `needed-from-clinic.md` | Everything the clinic still has to send or confirm |
| `tasks.md` | Build order, status, open questions for the client |
| `site-sections.md` | Short work list with effort, and what the client must provide |

If files disagree, the client's brief wins, then this file.

## 1. Brand and tone

- **B1** Tagline front and center across the site: "We are Okotoks Dental — Cared for like family".
- **B2** Audience: Okotoks families who want one clinic for all their dental needs.
- **B3** Warm, welcoming, inviting and personal. Not boutique or luxury. No huge corporate or group photos.
- **B4** Do not resemble the nearby competitor "Okotoks Dental Family Center" in name, colours or branding.

## 2. Layout

- **L1** No excessive white space. Tight section spacing, no dead areas.
- **L2** Key information condensed and scannable, above or near the fold.
- **L3** Hero: sharp, high-contrast headline over high-resolution clinic photography or crisp video.
- **L4** Sections flow into each other without gaps.
- **L5** Cleaner and less busy than Juniper Dental and East Mahogany Dental.

## 3. Photos and video

- **M1** Zero stock photos or stock video. Only the real clinic, doctors, staff and patients.
- **M2** Homepage keeps a non-intrusive clinic walkthrough video: compressed, fast and crisp.
- **M3** If video quality or speed suffers, fall back to a high-resolution clinic photo.
- **M4** The clickable "get to know us" intro video is much more prominent than today.
- **M5** Replace the scrolling gallery with a cleaner, modern photo layout using the new clinic photos.
- **M6** Replace the About backdrop (too many people, low quality) with smaller, personal team and doctor photos.

## 4. Must-have sections

- **F1 Online booking:** prominent and easy to find throughout the site, via RecallMax.
- **F2 Team bios:** warm bios for doctors and hygienists, including 2 new doctors. Highlight local ties to Okotoks and the Foothills.
- **F3 Google reviews:** clean live homepage widget with the real rating and recent reviews.
- **F4 Read / Leave a Review:** keep and refine the simple flow. Platforms to be confirmed (tasks.md, Q3).
- **F5 Insurance and fees:** clear, prominent callouts for:
  - "We follow the Alberta Dental Fee Guide"
  - Direct billing to insurance
  - Flexible payment plans
  - CDCP (Canadian Dental Care Plan) acceptance

## 5. Fixes carried over from the audit

Build these in from the start.

- **A1** Every image and link uses https, and http redirects to https.
- **A2** Privacy Policy page, linked in the footer.
- **A3** Any form (Jotform today) has a consent checkbox, a CAPTCHA, and a note not to send detailed health information.
- **A4** Email uses `mailto:` and phone uses `tel:`.
- **A5** Homepage title such as "Dentist in Okotoks, AB | Okotoks Dental". One H1 per page. Unique title and meta description per page, output by one SEO plugin only.
- **A6** `Dentist` structured data (the site has only generic types today): name, address, phone, hours, map link.
- **A7** Separate pages for Implants, Invisalign, Emergency, Children's, Sedation and Root Canals, 600+ words each.
- **A8** Descriptive alt text on every meaningful image.
- **A9** Footer year updates automatically. Map links use the normal Google listing, not google.com.ph.
- **A10** `robots.txt` points to the XML sitemap.
- **A11** Keep the existing GA4 property, set up Search Console, and track bookings, form submissions and phone clicks.

WordPress-only items (public user list, two-factor login, updates, backups) apply if the final site stays on WordPress. See tasks.md, Q8.

## 6. Conflicts to handle

- **L1 vs A5/A7:** the brief wants a short homepage and the audit wants more copy. Keep the homepage compact and put depth on the service pages.
- **M1 vs missing photos:** use the clinic's own current photos until new ones arrive. Never fill a gap with stock or AI-generated people.
- **B4 vs B1:** "family" is in the tagline, so use it there and in natural copy, but never as part of the clinic's name.
