# Content Guide

Everything on the site is editable with a plain text editor. There is no build step — save, commit, push, live.

## Where things live

| Content | File | Notes |
| --- | --- | --- |
| Hero headline, sub, badges | `index.html` (hero section) | The lime "punch" words use `<span class="punch-line">…</span>` with an inline SVG underline |
| Marquee items | `assets/js/main.js` → `MARQUEE` | Rendered twice automatically for the seamless loop |
| Work cards (9) | `assets/js/main.js` → `WORKS` | Each entry: title, category, image, blurb, links, tags, card tint |
| Services (4) | `assets/js/main.js` → `SERVICES` | Includes the "right fit" line and deliverable chips |
| Agency strip copy | `index.html` (aside in services section) | |
| Process stages (6) | `assets/js/main.js` → `PROCESS` | Each has chips + a review point |
| About paragraphs | `index.html` (about section) | |
| Principles + day-to-day | `assets/js/main.js` → `PRINCIPLES`, `DAYTODAY` | |
| Language mix bar | `index.html` (lang-mix block) | Widths + colors inline |
| Repository cards (9) | `assets/js/main.js` → `REPOS` | `live` is optional — omit the key to hide the "live" button |
| Contact copy | `index.html` (contact section) | Email appears in 4 places — search for `work@dev-aditya.com` |
| Footer | `index.html` (footer) | |

## Work card fields

```js
{
  slug: "unique-id",
  index: "01",                    // plate number shown on the card
  title: "Project Title",
  category: "Industry · Type",
  img: "assets/img/work-*.jpg",   // screenshot in assets/img
  alt: "describe the screenshot", // accessibility — always fill this
  site: "displayed-in-browser-bar.example",
  blurb: "One sentence summary.",
  live: "https://…",              // omit if there is no live site
  repo: "https://github.com/…",   // omit if there is no repo
  tags: ["strategy", "design"],   // must match filter keys: all/strategy/design/development/product
  tint: "tint-lav",               // tint-lav | tint-pink | tint-mint | tint-cream
}
```

## Adding an image

1. Optimize it first: ~1280 px wide JPEG (quality ≈ 80) for screenshots; ≤1000 px for illustrations.
2. Drop it in `assets/img/` with a stable lowercase name (e.g. `work-newproject.jpg`).
3. Reference it from the data array (`img`) or the HTML (`src`).
4. Keep total page weight in check — the whole `assets/img` folder should stay around or below ~1 MB.

## Tag filters

The filter chips in `index.html` carry `data-filter="all|strategy|design|development|product"`. The counts inside the chips are plain text — update them by hand when the arrays change (All 9, Strategy 3, Design 8, Development 8, Product 2 as shipped).

## Colors and type

All tokens live at the top of `assets/css/style.css` (see docs/DESIGN-NOTES.md for the full system).
