# aditya — designer & developer · portfolio website

A slice-inspired, single-page portfolio for **Aditya** — designer & developer for business websites, ecommerce and digital products (Delhi, India · working remote).

> **Live site:** https://www.dev-aditya.com · GitHub Pages: https://hello-aditya-dev.github.io/aditya-portfolio-site/
> GitHub: https://github.com/hello-aditya-dev

---

## What this is

A dependency-free, hand-crafted static website (HTML + CSS + vanilla JS) designed for **GitHub Pages**. No build step, no framework runtime — clone it, edit content, push, live.

### Design language
Inspired by the visual identity of slice.bank.in — a vivid purple→blue gradient world with hot-pink punches, lime accents, chunky rounded cards, pill buttons and floating glossy 3D art. Set in **Plus Jakarta Sans** with **JetBrains Mono** for technical labels and **Caveat** for the hand-drawn annotations that keep the page human.

### Brand
- `favicon.svg` / `logo-mark.svg` — the full-fledged logo: a geometric lowercase “a” (ring + stem) with a hot-pink spark, on the purple→blue gradient tile
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — raster icons
- `assets/img/og.jpg` — 1200×630 social share card (Open Graph + Twitter)

### Imagery — real + generated
- **Project screenshots** are captured directly from the **live websites** at a uniform 1440×900 (16:10), so every card crops cleanly with zero warping: bharatelectrosafe.com, ibsinfra.com, Strata, CloudSun, Saffron & Steam, Aarohan Legal, Maosaji, Tradesheet Studio, Big Boss Cafe. The two custom domains are geo-restricted from some networks; they were captured via a rendering service against the real domains.
- **Illustrations** (hero browser scene, the character portrait, desk scene, paper plane) are generative AI artwork created for this site in one consistent glossy-3D direction — purple world, hot-pink bolt, lime accents.
- **Hand-drawn touches** — arrows, underlines and notes are inline SVG scribbles + Caveat handwriting, so the page keeps a human voice.

## Features

- Slice-style brand loader (short on repeat visits, hard-capped, disabled for reduced motion)
- Staggered hero entrance: badge → headline → marker underline draw → CTAs, with floating stickers and a handwritten note
- **Filterable work grid** — 9 live commissions in browser-frame cards (uniform 16:10 screenshots, no warp), filter by Strategy / Design / Development / Product — each card carries an outcome line and links to a **full case-study page** (`case-studies/`, 9 pages with situation → decisions → results → client quote, wired for SEO with per-page OG tags + sitemap entries)
- **Testimonials section** — real client quotes (Bharat Electrosafe, Manish Singh — IBS Infra) with links into the matching case study
- Services (4 offerings for businesses + agency panel: full projects, part-time & white-label overflow), 6-stage process with review points
- About section with principles, day-to-day list and a personal voice
- Open-source archive — curated repos, **no vanity counters or fake language-percentage bars**
- **Contact form wired to email** (FormSubmit AJAX → `work@dev-aditya.com`) with validation, loading state, success state and a graceful mailto fallback, plus copy-to-clipboard with toast. A working-setup selector routes enquiries: own project vs agency full-project / part-time / overflow
- Scroll-reveal animations with per-card stagger (IntersectionObserver), fully responsive (390 px → desktop), sticky footer, accessible markup (aria labels, roles, focus rings, `prefers-reduced-motion` support)
- **International-buyer trust lines** — EU/US timezone overlap, contracts & invoices in USD (Wise · Stripe · PayPal), budget ranges shown in ₹ with USD equivalents, LinkedIn surfaced in footer & about

## One-time setup: activate the contact form

The form posts to FormSubmit’s AJAX endpoint (`https://formsubmit.co/ajax/work@dev-aditya.com`). **The very first submission** sends an activation email to `work@dev-aditya.com` — click **Activate** in that email once, and every later submission lands in the inbox automatically. (To change the destination email, update `form.action` in `index.html` and the address in `assets/js/main.js`.)

## Repository structure

```
.
├── index.html              # the whole page — all copy lives here too
├── case-studies/           # 9 case-study pages linked from the work cards
├── favicon.svg             # logo mark
├── logo-mark.svg           # same mark, for reuse
├── icon-192.png / icon-512.png / apple-touch-icon.png
├── manifest.webmanifest
├── robots.txt / sitemap.xml
├── assets/
│   ├── css/style.css       # design system + all components
│   ├── css/case.css        # case-study reading layout (loads after style.css)
│   ├── js/main.js          # content data arrays + interactions
│   └── img/                # optimized JPEGs (screenshots + 3D art + og.jpg)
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
- Design direction: inspired by the slice (slice.bank.in) brand aesthetic — this is an homage study for a personal portfolio, not affiliated with or endorsed by slice
- Illustrations: generated with AI for this project
- Project screenshots: captured from the respective live websites, which are owned by their owners / by Aditya

## License

MIT — see [LICENSE](LICENSE).
