# Shomuyiwa Adebayo Oriyomi — Official Actor Portfolio

Static, SEO-first portfolio site for **Shomuyiwa Adebayo Oriyomi**, Nollywood actor
(Lagos, Nigeria · from Ogun State · screen debut October 2024 with Nollywood Arena TV).

## Pages
| File | Purpose |
|---|---|
| `index.html` | Home — hero, debut badge, stats, bio teaser, film index, education cards |
| `about.html` | Long-form biography, at-a-glance facts, education timeline |
| `films.html` | Filmography — Agunbaniro, Oba Ika, Iyan Ogun Odun, 50/50, Ijangbon Meji |

## Design language: "Editorial Ivory"
Warm ivory paper `#F7F2E9`, espresso ink `#221A14`, oxblood `#8C2A1F`, terracotta
`#C4652E`. Display font **Fraunces**, body font **Manrope** (Google Fonts).
Deliberately distinct from prior dark-themed sites (indigo+gold, pine+copper).

## SEO
- Canonical + Open Graph + Twitter cards on every page
- JSON-LD: `Person` (+ spouse, `alumniOf`, `performerIn` Movie items),
  `WebSite`, `WebPage`, `ProfilePage`, `BreadcrumbList`, `ItemList` filmography
- `sitemap.xml` with image extensions, `robots.txt`
- Descriptive titles and meta descriptions on all three pages

## Engineering notes
- Reveal animations are **gated behind `html.js`** (inline head script). Without
  JavaScript, all content remains fully visible — no hidden sections.
- All portrait crops are 4:5 (`aspect-ratio`), never absolutely-positioned fills.
- Footer carries the **Designed by RTS** credit on every page.

## Run locally
```
python3 -m http.server 3000
```

## Set your domain (before self-hosting)
Canonical, Open Graph, Twitter, JSON-LD, `sitemap.xml` and `robots.txt` URLs use a
`__SITE_URL__` placeholder. Bake in your real domain (no trailing slash):
```
grep -rl "__SITE_URL__" . | xargs -r sed -i 's|__SITE_URL__|https://your-domain.com|g'
```

## Deploy (ZCode Sites)
```
bash scripts/package-shomuyiwa.sh     # builds .zcode-site/stage + download zip
node skills/site-deploy/scripts/zcode-site.mjs deploy .zcode-site/stage --new \
  --name "Shomuyiwa Adebayo Oriyomi Actor Portfolio" --prefix shomuyiwa-actor
```
Note: the free plan allows 3 sites; free a slot or upgrade first. After the first
successful deploy, bake the returned URL into the files and redeploy once so the
canonical/OG/sitemap URLs match the live address.
