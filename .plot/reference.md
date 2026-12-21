# Reference: facts and sources

Taken from the live site, <https://okotoksdental.com/>, on 17 Dec 2026 unless marked. **Confirm** means check with the client before launch.

## Clinic details

| | |
| --- | --- |
| Name | Okotoks Dental |
| Address | 55 Riverside Gate, Okotoks, AB T1S 1A4 (moved here in 2022) |
| Phone | 403-938-6684 |
| Email | admin@okotoksdental.com |
| Map position | 50.7243324, -113.9675104 |
| Facebook | <https://www.facebook.com/OkotoksDental2014> |
| Payment | Visa, Mastercard, Amex, debit, cash |

Some directories still show an old address, 66 North Railway St. Those listings should be corrected.

**Hours:** Mon 7:00–4:30 · Tue–Wed 7:00–7:00 · Thu 7:00–4:30 · Fri 8:00–3:00 · Sat by appointment

**Story:** serving Okotoks for over 40 years. Dr. Justin and Dr. Brandon are cousins who always wanted to practise together, and did from spring 2018. Accepting new patients of all ages. Evening and weekend appointments. Often able to treat emergencies the same day.

## Doctors (4 listed on the site)

| Doctor | Useful facts |
| --- | --- |
| Dr. Justin Comfort | Grew up in Calgary. University of Alberta dental school. Married to Krista, four boys who love raiding the toy bin. Chose Okotoks for its people and atmosphere. |
| Dr. Brandon Comfort | Born and raised in Calgary. Brigham Young University, then DMD at University of Nevada Las Vegas. Married to Alivia, two daughters and a son. Enjoys the outdoors. |
| Dr. Shayla Porter | Born and raised in Calgary; attended Strathcona Tweedsmuir. Queen's University, USC, dentistry in Cork, Ireland. Volunteered in Nepal. Joined 2022. Soccer, yoga, running. |
| Dr. David Cichy | Raised in NW Calgary. BYU Idaho, dentistry in Gold Coast, Australia. Speaks Tagalog. Married to Ashley, four daughters. |

Full bios: <https://okotoksdental.com/about/>. The homepage text leaves out Dr. Cichy.

**Hygienist photos on the site, by file name:** Alissa, Anna, Casey, Christine, Emily, Holly, Inna, Jenna, Jill, Kelsie, Lacey, Leah, Melissa, Tanin. No hygienist bios were found. **Confirm** who still works there.

## Services (18)

Invisalign, Sedation, Wisdom Teeth Extractions, Implants, Children's Dentistry, Root Canals, White Fillings, Cleanings, Check Ups, Whitening, Extractions, Emergency Exams, Crowns, Nightguards, Veneers, Bridges, Sealants, Sportsguards.

- Complimentary consultations offered: Invisalign, sedation, wisdom teeth.
- Sedation types: nitrous (laughing gas) and oral.

## Fees and insurance

- The site says it follows the **2024** Alberta Dental Association fee guide. The year and prices look out of date. **Confirm** before reusing any price.
- Direct billing: the clinic bills the insurer and collects the estimated patient portion on the day.
- Payment plans are offered.
- CDCP is not mentioned on the pages checked. It comes from the brief only. **Confirm** the wording.
- Current fee table: <https://okotoksdental.com/finances/>

## Media on the current site

| Item | Link |
| --- | --- |
| "Get to know us" video | <https://www.youtube.com/watch?v=LdIIrxSXL7o> |
| Homepage banner video | <https://www.youtube.com/watch?v=soc0ffmfzDY> |
| Logo, grey, 537×200 | <https://okotoksdental.com/wp-content/uploads/2017/02/logo-retina.png> |
| Reception photo | <https://okotoksdental.com/wp-content/uploads/2022/12/0028-CWD-OkotoksDental.jpg> |
| Clinic photos (about 15) | <https://okotoksdental.com/office-tour/> |
| Before and after | <https://okotoksdental.com/patient-gallery/> |

- Ask for the original video files and a vector logo. YouTube copies are not suitable for a crisp hero.
- **Privacy concern:** some before-and-after image file names on the live site appear to contain patient names. The clinic should rename them.

**Current style:** white and grey with blue (`#4086AA`, `#51AED6`); Fira Sans, Playfair Display SC and Dancing Script.

## Reviews

- Google: the clinic's listing is linked from the current site through a google.com.ph address. Get a clean link and Place ID.
- Facebook: <https://www.facebook.com/pg/OkotoksDental2014/reviews/>
- RateMDs: [Dr. Justin](https://www.ratemds.com/doctor-ratings/dr-justin-comfort-okotoks-ab-ca), [Dr. Brandon](https://www.ratemds.com/doctor-ratings/dr-brandon-comfort-calgary-ab-ca), [Dr. Shayla](https://www.ratemds.com/doctor-ratings/dr-shayla-porter-calgary-ab-ca/). None linked for Dr. Cichy.

## Current technical setup

Read from public page code on 17 Dec 2026. Admin-only plugins may be missing from this list; confirm in wp-admin.

| Part | What the site uses |
| --- | --- |
| CMS | WordPress; asset version tags show 7.2 |
| Theme | Beaver Builder Theme 1.7.17.1, with the stock child theme (no custom styles in its `style.css`) |
| Page builder | Beaver Builder 2.12.0.1/2.12.0.2, Ultimate Addons (UABB), PowerPack |
| Forms | Jotform embed, form 241145434995260, on the homepage and Contact. WPForms is also installed; leftover styling for its form 206 remains |
| SEO | All in One SEO 5.0.6.2 **and** The SEO Framework, both printing tags |
| Analytics | MonsterInsights 11.3.1 with GA4 `G-BGYPR5LPVP`; old `UA-102317661-1` still in the code |
| Cache | Breeze |
| Other plugins | WP Mail SMTP, Duplicator, UserFeedback, OptinMonster (`omapp`), SiteGround AI Studio |
| Host | Probably SiteGround (inferred from headers and plugin) |
| Content | 8 pages. No separate content types for doctors, services or reviews |

**Jotform fields:** name, phone, email, date of birth, services wanted, last dental visit, how they heard, preferred date and time. No consent box, privacy link or CAPTCHA found in the form code.

### Corrections to the 15 Dec audit

- Analytics **is** installed (GA4). Check that it receives data and tracks conversions.
- Structured data **exists**, but only generic types. `Dentist` is missing.
- `http://okotoksdental.com` loads without redirecting to https. Fix this along with the insecure images.
- Two SEO plugins create two meta descriptions and two canonical tags per page. Keep one plugin.
- `sitemap.rss` in robots.txt does load. Pointing to the XML sitemap is still better practice.
- No HSTS, CSP, X-Frame-Options, X-Content-Type-Options or Referrer-Policy headers found.
- Old descriptions say "over 20 years" while the About page says "over 40 years". About, Office Tour and Patient Gallery share one title.

## Booking: RecallMax

- Current site: no RecallMax link found on the pages checked.
- A practice administrator sets up Online Booking in the RecallMax dashboard, which provides a Book Online URL and website widget instructions.
- Docs: <https://www.partners.recallmax.com/book-online-practice>

## Design reference sites

URLs were found by matching names, so the client should confirm them. The notes are from the brief.

| Site | Take from it | URL |
| --- | --- | --- |
| Downtown Dental | Sharp hero type over strong photography | Needed; several clinics share this name |
| Wye Dental | Condensed homepage, little scrolling | <https://wyedental.com> |
| Vigee Dental | Smooth flow, no dead space, clear link to a doctor video. Make the tone family-friendly, not boutique | <https://vigeedental.com> |
| Juniper Dental | Energy, but cleaner and less busy | <https://juniperdental.ca> |
| East Mahogany Dental | Energy, but cleaner and less busy | <https://eastmahoganydental.ca> |

**Competitor to stay distinct from:** "Okotoks Dental Family Center". No listing under that exact name was found. It may be [Okotoks Family Dental](https://westernwheel.ca/directory/dentists/okotoks-family-dental-20654). **Confirm.**

Full audit: `../Okotoks Dental website audit.md`
