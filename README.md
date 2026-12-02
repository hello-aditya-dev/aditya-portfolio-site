# aditya — designer & developer · portfolio website

A slice-inspired, single-page portfolio for **Aditya** — designer & developer for business websites, ecommerce and digital products (Delhi, India · working remote).

> **Live site:** https://hello-aditya-dev.github.io/aditya-portfolio-site/
> Source of record: https://www.dev-aditya.com · GitHub: https://github.com/hello-aditya-dev

---

## What this is

A dependency-free, hand-crafted static website (HTML + CSS + vanilla JS) designed for **GitHub Pages**. No build step, no framework runtime — clone it, edit content, push, live.

### Design language
Inspired by the visual identity of slice.bank.in — a vivid purple→blue gradient world with hot-pink punches, lime accents, chunky rounded cards, pill buttons and floating 3D toys. Set in **Plus Jakarta Sans** with **JetBrains Mono** for technical labels.

### Imagery — real + generated
- **Project screenshots** are captured directly from the **live websites** (bharatelectrosafe.com, ibsinfra.com, Strata, CloudSun, Saffron & Steam, Aarohan Legal, Maosaji, Tradesheet Studio, Big Boss Cafe). Two custom domains (bharatelectrosafe.com, ibsinfra.com) are geo-restricted from some networks; Bharat Electrosafe uses its official GitHub repository social card instead.
- **Illustrations** (hero phone, lightning bolt, design tools, character, paper plane) are generative AI artwork created for this site in a consistent slice-style 3D direction.

## Features

- Pill navigation with scroll-aware blur
- Gradient hero with marker-underlined headline + floating 3D art
- Scrolling capability marquee (pauses on hover, disabled for reduced motion)
- **Filterable work grid** — 9 live commissions in browser-frame cards, filter by Strategy / Design / Development / Product
- Services (4 offerings + white-label agency strip), 6-stage process with review points
- About section with principles and day-to-day practice list
- Open-source archive: language-mix bar + 9 curated repositories
- Contact block with copy-to-clipboard email + toast
- Scroll-reveal animations (IntersectionObserver), fully responsive (390 px → desktop), sticky footer, accessible markup (aria labels, roles, focus rings, `prefers-reduced-motion` support)

## Repository structure

```
.
├── index.html              # the whole page — all copy lives here too
├── favicon.svg
├── assets/
│   ├── css/style.css       # design system + all components
│   ├── js/main.js          # content data arrays + interactions
│   └── img/                # optimized JPEGs (screenshots + 3D art)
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
- Images live in `assets/img/` — replace files, keep the names

## Deployment

GitHub Pages serves this repository from `main` / root (see docs/DEPLOYMENT.md). Every push to `main` is live within a minute or two.

## Credits & attribution

- Content, projects and copy: **Aditya** (dev-aditya.com, github.com/hello-aditya-dev)
- Design direction: inspired by the slice (slice.bank.in) brand aesthetic — this is an homage study for a personal portfolio, not affiliated with or endorsed by slice
- Illustrations: generated with AI for this project
- Project screenshots: captured from the respective live websites, which are owned by their owners / by Aditya

## License

MIT — see [LICENSE](LICENSE).
