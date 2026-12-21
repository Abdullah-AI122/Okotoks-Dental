"""Builds the site: python build.py

Reads each page in src/pages/, adds the shared header and footer, and writes
one finished HTML file per page to this folder. Edit src/, not the output.
"""
import html, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).parent
IMG = json.loads((ROOT / "assets/img/manifest.json").read_text())
BOOKING_URL = "contact.html#book"  # Replace with the clinic's RecallMax link
CDCP = "We accept the Canadian Dental Care Plan"  # Clinic to confirm wording

# Same line under the main heading on every page
TAGLINE = '<p class="tagline">Cared for like family</p>'

G_LOGO = '<svg class="g" viewBox="0 0 24 24" aria-hidden="true"><path d="M21.600 12.230c0-.71-.06-1.390-.18-2.050H12v3.870h5.380a4.600 4.600 0 0 1-2 3.020v2.510h3.230c1.890-1.740 2.990-4.300 2.990-7.350Z"/><path d="M12 22c2.700 0 4.960-.89 6.620-2.420l-3.230-2.510c-.9.6-2.040.95-3.390.95-2.600 0-4.810-1.760-5.600-4.120H3.060v2.590A10 10 0 0 0 12 22Z"/><path d="M6.400 13.900a6 6 0 0 1 0-3.800V7.510H3.060a10 10 0 0 0 0 8.980Z"/><path d="M12 5.980c1.470 0 2.790.5 3.820 1.500l2.870-2.870A10 10 0 0 0 3.060 7.510L6.400 10.100C7.190 7.740 9.400 5.980 12 5.980Z"/></svg>'


STAR = "m12 2.5 2.9 6.1 6.6.9-4.8 4.6 1.2 6.6-5.9-3.2-5.9 3.2 1.2-6.6-4.8-4.6 6.6-.9Z"


def stars(n):
    row = "".join(f'<path{"" if i < n else " class=off"} transform="translate({i * 24})" d="{STAR}"/>' for i in range(5))
    return f'<span class="stars" role="img" aria-label="{n} out of 5 stars"><svg viewBox="0 0 120 24" aria-hidden="true">{row}</svg></span>'


def reviews():
    """Cards for src/reviews.json. Real reviews only: words and stars exactly as the patient gave them."""
    return "\n".join(
        f'        <li><div class="rv-who"><span class="rv-initial" aria-hidden="true">{html.escape(r["name"][0])}</span>'
        f'<p><b>{html.escape(r["name"])}</b>{html.escape(r["about"])}</p>{G_LOGO}</div>'
        f'<p class="rv-rate">{stars(r["stars"])}<b>{r["stars"]}.0</b></p>'
        f'<blockquote>&ldquo;{html.escape(r["text"], quote=False)}&rdquo;</blockquote></li>'
        for r in json.loads((ROOT / "src/reviews.json").read_text(encoding="utf-8")))


def part(name):
    return (ROOT / "src/partials" / name).read_text(encoding="utf-8")


def img(m):
    """{{img name | alt | sizes | class | eager}}"""
    name, alt, sizes, cls, eager = ([x.strip() for x in m.group(1).split("|")] + [""] * 5)[:5]
    if name not in IMG:
        sys.exit(f"Unknown image: {name}")
    i = IMG[name]
    ws = i["widths"]
    srcset = ", ".join(f"assets/img/{name}-{w}.webp {w}w" for w in ws)
    load = 'fetchpriority="high"' if eager else 'loading="lazy" decoding="async"'
    css = f' class="{cls}"' if cls else ""
    return (f'<img src="assets/img/{name}-{ws[len(ws) // 2]}.webp" srcset="{srcset}" sizes="{sizes or "100vw"}" '
            f'width="{i["w"]}" height="{i["h"]}" alt="{html.escape(alt)}"{css} {load}>')


for f in sorted((ROOT / "src/pages").glob("*.html")):
    head, body = f.read_text(encoding="utf-8").split("-->", 1)
    meta = dict(re.findall(r"^(title|description|nav):\s*(.*)$", head, re.M))
    page = part("header.html") + '<main id="main">' + body + "</main>\n" + part("footer.html")
    page = page.replace("{{title}}", html.escape(meta["title"]))
    page = page.replace("{{description}}", html.escape(meta["description"]))
    page = re.sub(r"\{\{img (.*?)\}\}", img, page, flags=re.S)
    page = page.replace("{{reviews}}", reviews()).replace("{{tagline}}", TAGLINE)
    page = page.replace("{{booking}}", BOOKING_URL).replace("{{cdcp}}", CDCP)
    if meta.get("nav"):
        page = page.replace(f'<a href="{meta["nav"]}" data-nav', f'<a href="{meta["nav"]}" aria-current="page" data-nav')
    left = re.findall(r"\{\{.*?\}\}", page)
    if left:
        sys.exit(f"{f.name}: unresolved {left[:3]}")
    (ROOT / f.name).write_text(page, encoding="utf-8", newline="\n")
    print("built", f.name)
