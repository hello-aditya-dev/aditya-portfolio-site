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
- `og-v2.jpg` — 1200×630 social card: paper ground, espresso wordmark tile, the hero promise (regenerate via `docs/og-card.html`)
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

---

## punch-2 — the international-client layer (Dec 2026)

Brief: make first-time international clients go "we should hire him" before the
scroll ends. Everything stays inside the paper/ink/terracotta system; nothing
gets louder, more gets said.

Additions (index.html + main.js + style.css):

- **Scroll progress hairline** — 3px terracotta line, `--scroll-p` var, rAF-throttled.
- **Stats band** (new section after hero, espresso): 09 live builds · 07
  industries · 01 person brief-to-launch · 24h reply window. Fraunces italic
  numerals, marigold hand-underline SVGs, count-up on first view (IO, 1.4s
  cubic ease-out; reduced motion shows finals instantly). All numbers are
  verifiable from the page itself — nothing invented.
- **Promise card** — third card in the proof grid (espresso, marigold checks):
  the commitments the site already makes elsewhere, stated once, in one place.
  Chai/laptop spot (`promise-art.jpg`, 640) as the thumb.
- **Timezone section** (`#global`, ghost 06): flat sage-on-cream world map
  (`world-art.jpg` + `-800`, generated marker-free) with routes/pins/labels/
  animated paper plane drawn in an SVG overlay (`viewBox 0 0 1344 768` —
  overlay and <img> share the frame, so geometry always matches). Plane flies
  DEL→LON→NYC→DEL via SMIL `animateMotion`/`mpath` on a closed Q path; hidden
  under reduced motion. Delhi pin has a pulsing halo (`transform-box: fill-box`).
- **TZ cards** (JS-rendered from `TZ_CITIES`): Delhi (home base badge) /
  London / New York, live `Intl.DateTimeFormat` clocks (`data-clock`, 30s tick,
  h23), day-phase label with sun/moon icon (60s tick).
- **Async habits row** — end-of-day notes · staging always live · declared
  overlap hours.
- **FAQ** (`#faq`, unnumbered appendix band, cream): six native
  `<details>` items, answers assembled from claims the site already makes
  (USD/Wise/PayPal, full handover, NDAs, overflow mode, async, support
  period). Booklet/question-mark spot (`faq-art.jpg`, 640). Contact ghost
  becomes 07.
- **Live clocks in copy**: hero meta chip + footer "Delhi desk" line with
  forest pulse-dot.
- Footer nav gains FAQ link.

Numbers honesty rule: stats derive from page content (9 case studies, 7
distinct industries in WORKS categories, one-person claim already made, 24h
window already promised). No invented clients, quotes, or guarantees.

**Cache busting:** token bumped `punch1 → punch2` across all 11 pages.
Next bump: `punch3`.

## hero v2 — "the working desk" (brand5)

The hero's job: in five seconds an international client answers three
questions — is this person real and available, are they good, should I
talk to them. v2 re-orders the hero around those questions.

- **Chips row (top of copy column)** — availability chip (pulsing marigold
  dot + live booking month, promoted from the buried meta row) + identity
  chip (96px round `portrait-chip.jpg` portrait, "Aditya — designer &
  developer · Delhi"). Who + available-now, answered in the first glance.
- **Masked line reveal** — headline lines slide out of `overflow:hidden`
  masks (`.line-mask` > `.line`, `translateY(130%) → 0`, staggered).
  Reduced-motion: lines render static (explicit override). Marker draw
  kept; mask padding keeps the underline visible inside the clip.
- **The living proof wall** (`.proof-wall`, replaces dead `.float`
  collage): all three screenshots are now real links to the live sites.
  Main shot wears real browser chrome with the client's real URL
  (bharatelectrosafe.com). Hover/focus lifts a shot flat (rotate→0,
  scale 1.035) and slides up a caption bar — client name + LIVE SITE ↗.
  Touch devices show compact captions permanently (no hover to depend on).
  Pointer parallax: `initHeroParallax()` sets `--mx/--my` (-1..1) on the
  wall; each shot translates by `calc(var(--mx) * var(--depth) * 7px)` at
  per-layer depth (a 1.0, b 1.7, c 1.35) — desktop fine-pointer only,
  guarded against `prefers-reduced-motion`, rAF-throttled.
- **Meta row slimmed 5 → 3**: replies within a day · you talk to the
  person who builds it · Delhi desk — live IST clock · EU & US overlap.
- **Type scale**: h1 cap 4.15 → 4.5rem (5vw), tracking −0.024em ≥1440px.
- New asset: `portrait-chip.jpg` (96×96 square crop of unused
  portrait.jpg, 3.2KB). Stamp, stickers, hand-note, client marquee kept.

Cache token bumped `brand4 → brand5` across all 11 pages.
