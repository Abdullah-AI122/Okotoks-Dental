# Page guide

Each page is its own file in `src/pages/`. `python build.py` adds the header and footer and writes the finished page to the project root. Never edit the root HTML files.

## File format

```
<!--
title: Under 60 characters | Okotoks Dental
description: 120 to 155 characters, unique to this page
nav: services.html      (optional: the menu item to mark as current)
-->
<section class="page-top"> ... </section>
```

Write only what goes inside `<main>`. One `<h1>` per page, in `.page-top`.

## Shortcuts

- `{{img name | alt text | sizes | class | eager}}` : photo. Names are the keys in `assets/img/manifest.json`. Use `eager` only for the `.page-top` photo.
- `{{booking}}` : Book online link
- `{{cdcp}}` : CDCP sentence

## Building blocks (see `assets/css/site.css` and `src/pages/index.html`)

- Page top: copy it from `src/pages/implants.html`. Every page has the same one, always with a photo: `.photo` first, then `.text` with `<h1>`, `{{tagline}}`, `.lead` and two buttons.
- Bands: `<section class="sec">`, plus `mist` (light gold) or `river` (espresso). Always put `.wrap` inside.
- Buttons: `.btn` (main action), `.btn plain` (second action), grouped in `.actions`
- Layout: `.split`, `.split wide-left`, `.split wide-right`, `.split top`, `.head`
- Long text with a side box: `.with-aside` > `.prose` + `<aside class="aside">`
- Lists of links: `.rows`. Questions: `<details><summary>`. Photos: `.photos` with `w5`/`w6`/`w7`/`w8`. People: `.doctors`, `.bio`, `.team`. Cases: `.cases`. Forms: `.form`.
- Missing client content: add it to `.plot/needed-from-clinic.md`. Do not put notes on the page, and do not make up the missing facts.
- Closing strip on inner pages: `<section class="book-strip river"><div class="wrap"><h2>..</h2><div class="actions">..</div></div></section>`

If a page truly needs new CSS, put a small `<style>` at the top of that page. Do not edit `site.css`, the partials, `site.js` or `build.py`.

## Look

It should look like a local clinic's own site, not a template.

- Follow the palette, fonts and rounded style in `.plot/skills.md`. Icons belong only on the homepage service cards.
- No emoji, stock photos or made-up statistics.
- No numbered section markers, no section that repeats another.
- Vary the layout between pages. Sibling service pages must not be copies with the words swapped.
- Keep spacing tight. Every section needs a reason to exist.

## Words

- Sound like a friendly person at the front desk. Short, plain sentences. "We" and "you". Canadian spelling.
- Be specific. Avoid: state-of-the-art, comprehensive, journey, smile transformation, nestled, elevate, seamless, peace of mind, "not just X but Y", "whether you're", groups of three adjectives, and dashes used for drama.
- Headings say something real, for example "What happens at a first visit", not "Our commitment to you".
- Facts about the clinic come only from `.plot/reference.md` and the live site. Never invent staff details, equipment, prices, statistics, reviews, guarantees, timelines or policies.
- General dental information must be accurate, widely accepted and modest. Say what varies and that the dentist will advise. No promised results, no "painless", no "best".
- Use the correct fact: over 40 years in Okotoks; new building since 2022; often same-day emergencies (not guaranteed).
