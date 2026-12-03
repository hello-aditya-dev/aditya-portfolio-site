# Brand & Design Notes — "the plain-spoken craftsman"

The visual direction is warm, editorial and hand-set: a workshop letterpress feel built for
the businesses Aditya actually serves — manufacturers, infra companies, cafés, law firms.
It replaces the previous slice-inspired system (purple→blue gradients, hot pink, lime,
glossy 3D renders), which read as generative-template aesthetics and undercut the site's
core promise: *one real person, doing real work, clearly*.

## Brand story (one line)

**One person. End to end. Real websites for real businesses.**

Every visual choice serves that line: paper not polish, ink not neon, screenshots not 3D
toys, one accent with a job instead of a rainbow of tints.

## Palette (see `assets/css/style.css` `:root`)

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#faf7f0` | page background — warm paper |
| `--paper-deep` | `#f1ebdf` | cards, chips, tinted sections |
| `--cream` | `#f6efdf` | warmer card tint (about section) |
| `--clay-tint` | `#f5e5d5` | soft terracotta wash (work/service cards) |
| `--sage-tint` | `#e7eee2` | soft forest wash (work/service cards) |
| `--clay` | `#b4552d` | terracotta — primary actions, h2 accents, icons (4.6:1 on paper, AA large) |
| `--clay-deep` | `#8f411e` | AA-safe terracotta for small text (5.5:1 on paper) |
| `--marigold` | `#e3a72f` | highlight underline, stars, dots, mode tags — decorative only, never small text on light |
| `--forest` | `#3a7d54` | success green (4.6:1 on paper) |
| `--forest-deep` | `#2e6a47` | AA-safe green for small text |
| `--espresso` | `#2a2118` | dark panels: agency strip, footer, alt stickers, case quotes |
| `--ink` | `#211a12` | warm near-black body ink (≈14:1 on paper) |
| `--panel-clay` | `#8f411e` | contact card background — the warm conversion moment (cream text 6.4:1) |

### Accent discipline (the marketing rule)

One accent, one job — applied the same way on every page:

- **Terracotta (clay)** = *action & brand*: buttons, links, h2 accents, icons, the contact panel.
- **Marigold** = *emphasis*: the hand-drawn underline under the hero promise, stars, small dots.
- **Forest** = *proof*: check marks, "live" results, review labels.
- **Espresso** = *gravity*: agency strip, footer, quote blocks — dark, quiet, confident.

No gradients anywhere. No neon. Contrast verified for AA (normal text 4.5:1, large 3:1).

## Logo

`favicon.svg` / `logo-mark.svg` — a geometric lowercase "a" (ring + stem, stroke-based) in
paper cream on a **solid espresso tile**, with a 4-point marigold spark. No gradient tile,
no font dependency. PNG derivatives (`icon-192.png`, `icon-512.png`, `apple-touch-icon.png`)
are full-bleed renders of the same mark.

## Type

- **Fraunces** (variable, opsz 9–144; 400–700 + italics) — display moments with a soul:
  hand-note annotations, the process quote, case-study client attributions, the 404 aside.
  Fraunces italic replaced Caveat handwriting — human without the gimmick.
- **Plus Jakarta Sans** 400/600/700/800 — body, UI, headlines.
- **JetBrains Mono** 400/700 — browser-bar URLs and repo names only.

## Imagery

- **Hero**: a collage of three real client screenshots (work-bharat, work-cloudsun,
  work-saffron) in white frames, lightly rotated, with the same sticker system. The work
  *is* the hero art — nothing sells "live websites" like live websites.
- `services-art.jpg` / `process-art.jpg` / `about-art.jpg` / `contact-art.jpg` — flat,
  matte editorial illustrations (risograph texture) in the brand palette: terracotta,
  marigold, forest, espresso on warm cream. They replaced the glossy 3D renders. Each has
  an `-800.jpg` srcset variant.
- `work-*.jpg` — real screenshots captured from the live websites at **1440×900 (16:10)**
  so every browser-frame card crops identically; `-800.jpg` variants for phones.
- `og.jpg` — 1200×630 social card: paper ground, espresso wordmark tile, the hero promise
  with marigold underline, two live screenshots. 73 KB.
- Hand-drawn arrows/underlines are inline SVG paths (clay/marigold).

## Motion

Unchanged in structure from the previous system, calmer in feel:

| Animation | Where | Notes |
| --- | --- | --- |
| loader | first paint | paper flash + logo pop, ~900 ms first visit, 350 ms repeat, hard-capped, removed after fade |
| `.rise` stagger | hero children | delays via `--d` |
| marker draw | hero underline | SVG stroke-dashoffset, marigold |
| `floaty` | hero collage, stickers, section art | 3.6–6 s |
| `drift` blobs | hero + contact background | warm washes at low opacity |
| hover lift + tilt | work cards | 0.5 s ease-out |
| screenshot zoom | work card images | 0.8 s on hover |
| `.reveal` stagger | every section/card | IntersectionObserver |

`prefers-reduced-motion: reduce` disables all of the above (loader removed entirely).

## Accessibility

- Semantic landmarks (`nav`, `main`, `section[aria-label]`, `footer`)
- Filter chips use `aria-pressed`; icon-only links carry `aria-label`s; form fields have labels
- Form status uses `role="status" aria-live="polite"`
- Visible `:focus-visible` rings (3 px clay, offset)
- All images have `alt` text (decorative art uses `aria-hidden`)
- Contrast: ink on paper ≈ 14:1; cream on espresso ≈ 12:1; clay-deep small text 5.5:1;
  white/cream on clay ≥ 4.5:1; marigold only for large/decorative elements
- Reduced-motion support as above; sticky footer via `min-height: 100svh` flex column

## SEO & performance

Unchanged from the December hardening pass (see git history): canonical + robots + JSON-LD
on all 10 pages, sitemap lastmod, 800w srcset variants, hero preload (now the first collage
screenshot), trimmed font weights, vercel.json caching, branded 404, llms.txt.

Loader note: the loader is a *paper* moment now — light background, ink wordmark, clay ring.
It reads as a page turn, not a brand billboard.

## Class-name map (old → new, for future edits)

| Old | New |
| --- | --- |
| `--brand` / `--brand-deep` | `--clay` / `--clay-deep` |
| `--punch` / `--punch-ink` | `--marigold` / `--clay-deep` (context) |
| `--lime` / `--leaf` | `--marigold` / `--forest` (+ `--forest-deep`) |
| `--lav` / `--pink-tint` / `--mint-tint` | `--paper-deep` / `--clay-tint` / `--sage-tint` |
| `.tint-lav` / `.tint-pink` / `.tint-mint` | `.tint-paper` / `.tint-clay` / `.tint-sage` |
| `.sn-purple` / `.sn-pink` / `.sn-lime` | `.sn-clay` / `.sn-ink` / `.sn-marigold` |
| `.accent-pink` | `.accent-forest` |
| `.q-ava.pink` | `.q-ava.alt` |
| `.m-dot.pink` / `.m-dot.lime` | `.m-dot.clay` / `.m-dot.forest` |
| `.repo-btn.limey` | `.repo-btn.gold` |
| `--grad-pill` / `--grad-hero` / `--grad-cta` | removed — solid `--clay`, `--wash-hero`, `--panel-clay` |
| `--font-hand` (Caveat) | `--font-serif` (Fraunces italic) |

## Personality layer (punch-1 pass)

The palette stays quiet; the details carry the character. Added in the
"punch-1" commit — all restrained, all in the brand system, all respect
`prefers-reduced-motion`:

| Class | What it is | Where |
| --- | --- | --- |
| `.ghost-num` | Oversized Fraunces italic numeral (5% ink) behind each section header | every `has-ghost` section wrap, 01–06 |
| `.stamp` | Rotating circular-text badge ("maker's seal") | about portrait + contact card (desktop) |
| `.work-spot` | Round spot-illustration emblem on each work card (`spot-*-240.jpg`) | work grid, hover springs |
| `.case-spot` | Framed spot illustration taped to case-hero top-right (9 themes) | all case studies, hidden < 960px |
| `.proof-art` | Chai + speech-bubble illustration | testimonials header |
| `os-art.jpg` | Archive-shelf illustration replaces the gh-chip | open-source header (float-art pattern) |
| `.foot-chai` | Little chai cup with looping steam animation | footer bottom line |
| `body::after` | SVG paper grain, 5% multiply | whole site (removed under reduced motion) |

New illustrations (all flat matte editorial, brand palette, JPG q82):
`assets/img/spot-*.jpg` (+ `-240` thumbs), `os-art.jpg` (+ `-800`),
`quote-art.jpg`, `404-art.jpg`.

**Cache busting:** static assets are linked with `?v=punch1`
(style.css, case.css, main.js). Bump the token on every design change —
vercel.json caches assets for 7 days, so without the bump returning
visitors keep the old look. Next bump: `punch2`, and so on.
