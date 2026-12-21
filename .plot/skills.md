# Skills: how to build this site

Rules to follow on every page. IDs in brackets refer to `requirements.md`.

## Design

**Direction chosen by the user (17 Dec 2026):** warm, with an Okotoks foothills feel. Layout inspired by the CuraDent dental template: rounded panels, pill buttons, icon service cards, booking card over the video, photo strip.

| Name | Colour | Used for |
| --- | --- | --- |
| Cream | `#FAF7EF` | Page background, text on dark |
| Soft Gold | `#EEC582` | Main buttons, accents; light tint for panels |
| Walnut | `#785F4F` | Secondary text, lines, hills |
| Espresso | `#4A3A31` | Headings, dark bands, buttons on mountain panels |
| Charcoal | `#3C3C3C` | Body text, footer |

- Use only these colours, or lighter tints of them. Never use gold for text on a light background.
- **Fonts (final, chosen by the user; same as the clinic's current site, see `fonts-reference.png`):**
  - Playfair Display SC: "Okotoks Dental" and all headings, regular weight
  - Dancing Script: the tagline "Cared for like family" only
  - Fira Sans: all other text, buttons and forms
  - Files are in `assets/fonts/`. Do not add other fonts.
- Section sizes follow the CuraDent reference: edge-to-edge page top, two-column service cards with large round icons, dentist photos at 176:208, edge-to-edge video with the booking card overlapping it.
- Page tops have depth: `mountains.svg` (tall snow-capped peaks, highest on the left behind the person, low on the right behind the text), then the cut-out person, then `foothills-front.svg` (mist and near hills) over their lower edge. Text sits on top. No round shape behind people (user decision).
- **Section pattern (homepage approved first, then other pages):** pill label, heading, and on the right a gold button. Services and the appointment card are centred instead. All cards and photos use the same 10px corners (`--r`), and all homepage sections use the same spacing.
- **Homepage services section:** pill label, large centred heading, four compact cards in a 2 x 2 grid (about 190px tall on desktop). Each has a shaded dental illustration in a gold circle, a title, small text (16px) and a "Read more" arrow. The second card is highlighted. Keep card text to about 130 characters.
- **Consistency rule:** every page uses the same edge-to-edge page top (`.page-top`, height set by `--top-h`): a real team member on the left in front of the foothills. On the right, in this order: heading (54.4px), the tagline "Cared for like family" (46.4px, added with `{{tagline}}`), one short paragraph, two buttons. Both sizes step down on tablets and phones. No icon and no "We are" line (user decision). Keep the paragraph under about 150 characters. Cut-out photos are named `cut-*` in `assets/img/`.
- **Text scale:** sizes come only from `--h1`, `--tagline`, `--h2`, `--h3`, `--item`, `--lead` and `--small` in `site.css`. Weights are 400, 500 (menu) and 600. Never set a size on a single page.
- The loader (logo with the foothills line) is in `src/partials/header.html`, so every page has it.
- Section padding: about 48–72px on desktop and 32–48px on mobile [L1].
- Change background colour or image between sections instead of adding gaps [L4].
- One idea and one main action per section. No carousels, pop-ups or stacked badges [L5].
- Hero text must stay readable over every video frame. Use a dark gradient behind it [L3].

## Homepage order

1. Header: logo, short menu, phone number, **Book Online**
2. Hero: tagline, one supporting line, Book Online and Call, walkthrough video or photo
3. Trust strip: Google rating, fee guide, direct billing, payment plans, CDCP
4. Services: main six, with a link to all
5. "Get to know us" video with a large play button, beside a short clinic story
6. Doctors: small personal photos with one line each
7. Google reviews, with Read and Leave a Review
8. Clinic photo grid
9. Hours, map, contact and booking
10. Footer: Privacy Policy, email, phone

On mobile, keep Call and Book Online in a fixed bottom bar.

## Copy

- Write as "we" to "you". Short, plain sentences, like a friendly receptionist.
- Use Canadian spelling (colour, centre).
- Use facts from `reference.md`. Never invent bios, reviews, ratings, credentials or prices.
- Do not promise results or claim to be "the best". The clinic should check copy against Alberta's dental advertising rules.
- List missing content in `needed-from-clinic.md`. Do not show notes on the pages (user decision, 17 Dec 2026).

## Photos and video

- Real clinic media only [M1]. Serve AVIF or WebP in several sizes, with width and height set.
- Background video: muted, looping, `playsinline`, no controls, self-hosted MP4/WebM. Aim for 8–15 seconds and under about 4 MB, with a poster image.
- Show only the poster on slow connections and for `prefers-reduced-motion` [M3].
- Intro video: load the YouTube player only after a click.
- Before-and-after photos need confirmed patient consent and anonymous file names.

## Features

- **Booking:** one shared Book Online link or widget, so the RecallMax URL is set in one place. Until it arrives, label it as a placeholder.
- **Reviews:** real data only. In the mockup, label sample content as sample. Keep API keys off the page or restrict them by domain.
- **CDCP:** state acceptance only once the client confirms the wording.

## Code

- Semantic HTML, mobile first, one shared set of CSS variables.
- Accessibility target: WCAG 2.2 AA. Keyboard access, visible focus, labels, 4.5:1 text contrast.
- Speed targets: LCP under 2.5s, CLS under 0.1, INP under 200ms.

## Check before calling a page done

- [ ] Looks right at 375, 768 and 1440px with no sideways scrolling
- [ ] No dead white space; Book Online is always easy to reach
- [ ] No stock media, invented facts or unlabelled placeholders
- [ ] All links work; no `http://` resources; no console errors
- [ ] One H1, unique title and description, alt text, valid structured data
- [ ] Meets the requirement IDs it covers, and `tasks.md` is updated
