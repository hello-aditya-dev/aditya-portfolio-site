# aditya — designer & developer · portfolio website

A single-page portfolio for **Aditya** — designer & developer for business websites, ecommerce and digital products (Delhi, India · working remote), set in a warm editorial brand system: paper, espresso ink, terracotta, marigold and forest.

> **Live site:** https://www.dev-aditya.com · GitHub Pages: https://hello-aditya-dev.github.io/aditya-portfolio-site/
> GitHub: https://github.com/hello-aditya-dev

---

## What this is

A dependency-free, hand-crafted static website (HTML + CSS + vanilla JS) designed for **GitHub Pages**. No build step, no framework runtime — clone it, edit content, push, live.

### Design language
"The plain-spoken craftsman" — warm paper ground, espresso ink, a terracotta accent that always means *action*, a marigold highlight that always means *emphasis*, forest green for *proof*. **Fraunces** (editorial serif) for the human annotations, **Plus Jakarta Sans** for body and UI, **JetBrains Mono** for technical labels. No gradients, no neon — one accent with a job, on every page.

### Brand
- `favicon.svg` / `logo-mark.svg` — the full-fledged logo: a geometric lowercase “a” (ring + stem) with a marigold spark, on a solid espresso tile
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — raster icons (full-bleed renders of the mark)
- `assets/img/og-v3.jpg` — 1200×630 social share card (Open Graph + Twitter; source: `docs/og-card.html`)

### Imagery — real + illustrated
- **Project screenshots** are captured directly from the **live websites** at a uniform 1440×900 (16:10), so every card crops cleanly with zero warping: bharatelectrosafe.com, ibsinfra.com, Strata, CloudSun, Saffron & Steam, Aarohan Legal, Maosaji, Tradesheet Studio, Big Boss Cafe, Gaurikrit. The two custom domains are geo-restricted from some networks; they were captured via a rendering service against the real domains. **The hero collage is built from these same real screenshots** — the work is the hero art.
- **Section illustrations** (services, process, the about character, the contact paper plane) are flat, matte editorial artwork created for this site in one consistent risograph direction — terracotta, marigold, forest and espresso on warm cream.
- **Hand-drawn touches** — arrows, underlines and notes are inline SVG scribbles set in Fraunces italic, so the page keeps a human voice without the gimmick.

## Features

- Brand loader (quiet paper moment — short on repeat visits, hard-capped, disabled for reduced motion)
- Staggered hero entrance: badge → headline → marker underline draw → CTAs, with floating stickers and a handwritten note
- **Filterable work grid** — 10 live commissions in browser-frame cards (uniform 16:10 screenshots, no warp), filter by Strategy / Design / Development / Product — each card carries an outcome line and links to a **full case-study page** (`case-studies/`, 10 pages with situation → decisions → results → client quote, wired for SEO with per-page OG tags + sitemap entries)
- **Testimonials section** — real client quotes (Bharat Electrosafe, Manish Singh — IBS Infra) with links into the matching case study
- Services (4 offerings for businesses + agency panel: full projects, part-time & white-label overflow), 6-stage process with review points
- About section with principles, day-to-day list and a personal voice
- Open-source archive — curated repos, **no vanity counters or fake language-percentage bars**
- **Contact form wired to email** (FormSubmit AJAX → `work@dev-aditya.com`) with validation, loading state, success state and a graceful mailto fallback, plus copy-to-clipboard with toast. A working-setup selector routes enquiries: own project vs agency full-project / part-time / overflow
- Scroll-reveal animations with per-card stagger (IntersectionObserver), fully responsive (390 px → desktop), sticky footer, accessible markup (aria labels, roles, focus rings, `prefers-reduced-motion` support)
- **International-buyer trust lines** — EU/US timezone overlap, contracts & invoices in USD (Wise · PayPal · UPI), budget ranges shown in ₹ with USD equivalents, LinkedIn surfaced in footer & about

## One-time setup: activate the contact form

The form posts to FormSubmit’s AJAX endpoint (`https://formsubmit.co/ajax/work@dev-aditya.com`). **The very first submission** sends an activation email to `work@dev-aditya.com` — click **Activate** in that email once, and every later submission lands in the inbox automatically. (To change the destination email, update `form.action` in `index.html` and the address in `assets/js/main.js`.)

## Repository structure

```
.
├── index.html              # the whole page — all copy lives here too
├── case-studies/           # 10 case-study pages linked from the work cards
├── favicon.svg             # logo mark
├── logo-mark.svg           # same mark, for reuse
├── icon-192.png / icon-512.png / apple-touch-icon.png
├── manifest.webmanifest
├── robots.txt / sitemap.xml
├── assets/
│   ├── css/style.css       # design system + all components
│   ├── css/case.css        # case-study reading layout (loads after style.css)
│   ├── js/main.js          # content data arrays + interactions
│   └── img/                # optimized JPEGs (screenshots + editorial art + og-v3.jpg)
├── docs/
│   ├── CONTENT-GUIDE.md    # how to edit every piece of content
│   ├── DESIGN-NOTES.md     # tokens, motion, imagery sourcing
│   └── DEPLOYMENT.md       # GitHub Pages setup + custom domain
├── LICENSE                 # MIT
└── .nojekyll               # serve files as-is (skip Jekyll)
```

## Quick start

```bash
# view locally
python3 -m http.server 8080    # or: npx serve
# open http://localhost:8080
```

## Updating content

See **docs/CONTENT-GUIDE.md** for the full walkthrough. In short:

- Work cards, services, process stages, principles and repos are data arrays at the top of `assets/js/main.js`
- Static copy (hero, about paragraphs, contact) lives in `index.html`
- Images live in `assets/img/` — replace files, keep the names (work screenshots: 1440×900, 16:10)

## Deployment

GitHub Pages serves this repository from `main` / root (see docs/DEPLOYMENT.md). Every push to `main` is live within a minute or two. `www.dev-aditya.com` mirrors this repository.

## Credits & attribution

- Content, projects and copy: **Aditya** (dev-aditya.com, github.com/hello-aditya-dev)
- Illustrations: generated with AI for this project (flat editorial direction, brand palette)
- Project screenshots: captured from the respective live websites, which are owned by their owners / by Aditya

## License

MIT — see [LICENSE](LICENSE).
