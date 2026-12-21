# Okotoks Dental website audit

Dec 15, 2026 · @Fyez Irfan

## Summary

[okotoksdental.com](https://okotoksdental.com/) works and looks fine to patients, but it has 4 urgent problems. Most are about security and trust, and all 4 are quick to fix. The biggest growth opportunity is SEO: the site has no service pages and no local business schema, so it misses many local Google searches.

The site runs on WordPress with the Beaver Builder page builder and the All in One SEO plugin.

| Area | Health | Main problem |
| --- | --- | --- |
| Security | Poor | Images load over insecure http, and staff login names are public |
| Privacy and compliance | Poor | No privacy policy, and no consent on the appointment form |
| SEO | Fair | Basic tags are set, but there are no service pages and no schema |
| Usability | Fair | The email link is broken, and there is no visitor tracking |

**Fix these 4 first:**

1. Make every image and link load over https.
2. Hide the public list of WordPress user names.
3. Add a privacy policy, a consent checkbox and a CAPTCHA to the form.
4. Fix the email link, which is coded as a phone link.

## Security

The site has 3 security issues. Two of them are urgent.

### 1. Insecure images and links (urgent)

- **Problem:** The pages use https, but many images still load over plain http (this is called "mixed content"). The homepage has 9 such images. On the [Services page](https://okotoksdental.com/services/), the logo, the payment-methods image and almost every service image load this way. The [Contact page](https://okotoksdental.com/contact/) has the same problem. The RateMD review link also uses http.
- **Why it matters:** Browsers can block these images or show a "Not secure" warning. That makes patients trust the site less, and Google trusts it less too.
- **Fix:** Run a search-and-replace on the database to change `http://okotoksdental.com` to `https://okotoksdental.com`, using the Better Search Replace plugin. Then re-upload or relink any images that still break, and change the RateMD link to https.

### 2. Staff login names are public (urgent)

- **Problem:** WordPress has a public address at `/wp-json/wp/v2/users`. On this site, it lists 3 users with their login-style names.
- **Why it matters:** Attackers get the user names for free. Then they only need to guess the passwords.
- **Fix:** Block that address for visitors who are not logged in. A security plugin such as Wordfence or Solid Security can do this. Also turn on two-factor login and limit failed login attempts.

### 3. Software versions are visible

- **Problem:** Anyone can see that the site uses WordPress, Beaver Builder and All in One SEO, and the SEO plugin shows its version number in the page code.
- **Why it matters:** Old versions with known holes are easy to find and attack.
- **Fix:** Keep WordPress, the theme and all plugins updated. Hide the version numbers where you can, and take regular off-site backups.

## Privacy and compliance

The site collects patient details through an appointment form, but no page links to a privacy policy.

- **Problem:** The [Contact page](https://okotoksdental.com/contact/) asks visitors to fill out a form. The page mentions no CAPTCHA, no consent checkbox and no privacy notice.
- **Why it matters:** Dental offices in Alberta handle health information. Canadian privacy rules expect a clear notice about what is collected and why. Without a CAPTCHA, the form will also attract spam.
- **Fix:**
  1. Add a Privacy Policy page and link it in the footer.
  2. Add a consent checkbox to the form, such as "I agree to be contacted about my appointment."
  3. Add a CAPTCHA, such as Google reCAPTCHA or Cloudflare Turnstile.
  4. Tell visitors not to send detailed health information through the form.

This audit is not legal advice. The clinic should confirm the exact rules with the Alberta Dental Association or a privacy advisor.

## SEO

The basics are in place, but the site has too few pages and too little content to rank well for local dental searches.

### Already good

- Every page checked has its own title and meta description.
- Canonical tags, Open Graph tags and a Twitter card are set, so links share well on social media.
- The site works on phones (it has a mobile viewport tag).
- All 12 homepage images have alt text.
- A sitemap exists at [/sitemap.xml](https://okotoksdental.com/sitemap.xml).

### Problems to fix

| Issue | What we found | Fix |
| --- | --- | --- |
| No service pages | All 18 services sit on one [Services page](https://okotoksdental.com/services/) | Make one page per main service (Implants, Invisalign, Emergency, Children's, Sedation, Root Canals), each with 600+ words |
| No local business schema | No structured data found | Add "Dentist" schema with the name, address, phone, hours and map link |
| Weak homepage title | The title is just "Okotoks Dental" | Use something like "Dentist in Okotoks, AB \| Okotoks Dental" |
| Thin homepage | About 450–500 words | Add about 300 words on the team, the services and the areas served |
| No main heading on Contact | "Request an Appointment" is a smaller heading | Make it the page's H1 |
| Weak alt text | Filename-style alt text such as "tooth-2" and "molar-5-1" | Describe each image, such as "Dental implant illustration" |
| Wrong sitemap in robots.txt | [robots.txt](https://okotoksdental.com/robots.txt) points to sitemap.rss | Point it to /sitemap.xml |
| Few pages in the sitemap | The sitemap lists pages only, with no blog | Add a blog with 1–2 posts a month answering common patient questions |

## Usability and other issues

These are small issues, but they affect how professional the site looks and whether the clinic can measure results.

- **Broken email link:** The link for admin@okotoksdental.com is coded as a phone link (`tel:`), so clicking it does nothing useful. Change it to a `mailto:` link.
- **No visitor tracking:** No Google Analytics or similar tool is visible. Add Google Analytics 4 and Google Search Console, and track form submissions and phone-number clicks as conversions.
- **Out-of-date footer:** The footer still says © 2022. Make the year update itself automatically.
- **Wrong Google Maps links:** The map links go to google.com.ph (the Philippines version of Google). Use the clinic's normal Google Business Profile link instead.
- **No online booking:** Patients can only request a time through the form or by phone. An online booking tool could bring in more appointments.

## Action plan

The 5 high-priority fixes take about one working day in total. Service pages are the biggest job and the biggest SEO win.

| Task | Priority | Owner | Effort | Status |
| --- | --- | --- | --- | --- |
| Make all images and links load over https | High | Developer | 1–2 hours | Not started |
| Block the public WordPress user list | High | Developer | 30 min | Not started |
| Write and link a Privacy Policy page | High | Clinic + writer | 2–3 hours | Not started |
| Add a consent checkbox and CAPTCHA to the form | High | Developer | 1 hour | Not started |
| Fix the email link | High | Developer | 5 min | Not started |
| Turn on two-factor login, updates and backups | Medium | Developer | 1 hour | Not started |
| Add Dentist schema | Medium | Developer | 1 hour | Not started |
| Rewrite the homepage title and add content | Medium | Writer | 2 hours | Not started |
| Fix the Contact H1, alt text and robots.txt sitemap | Medium | Developer | 1–2 hours | Not started |
| Set up Google Analytics 4 and Search Console | Medium | Developer | 1 hour | Not started |
| Build one page per main service | Medium | Writer + developer | 2–3 days | Not started |
| Update the footer year and Google Maps links | Low | Developer | 15 min | Not started |
| Start a patient-questions blog | Low | Writer | Ongoing | Not started |
| Consider an online booking tool | Low | Clinic | Depends on tool | Not started |

## Scope and limits

This audit is based on reading the site's public pages on 15 December 2026. It did not include a direct server scan.

**Checked:** the [homepage](https://okotoksdental.com/), [Services](https://okotoksdental.com/services/), [Contact](https://okotoksdental.com/contact/), [robots.txt](https://okotoksdental.com/robots.txt), [sitemap.xml](https://okotoksdental.com/sitemap.xml) and the public WordPress user list.

**Not checked yet:**

- Security headers → test at [securityheaders.com](https://securityheaders.com)
- SSL certificate details → test at [SSL Labs](https://www.ssllabs.com/ssltest/)
- Page speed and Core Web Vitals → test at [PageSpeed Insights](https://pagespeed.web.dev/)
- Google Business Profile, reviews and local rankings
- The fields inside the appointment form, and whether the form sends correctly
- The other pages (Finances, Reviews, About, Office Tour, Patient Gallery)
