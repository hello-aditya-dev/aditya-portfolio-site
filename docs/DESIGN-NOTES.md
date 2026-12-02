# Design Notes — the "slice-inspired" system

The visual direction is an homage to the brand aesthetic popularised by slice.bank.in
(vivid purple→blue gradients, hot-pink punches, lime accents, chunky rounded cards, pill
buttons, floating glossy 3D toys, hand-drawn personality). This is a personal-portfolio
study, not an official asset of slice.

## Tokens (see `assets/css/style.css`)

| Token | Value | Use |
| --- | --- | --- |
| `--brand` | `#5b16d8` | primary purple — buttons, links, accents |
| `--brand-deep` | `#3c0f96` | wordmark, strong text on light |
| `--punch` | `#f23b8c` | hot pink — spark, stickers, dots |
| `--lime` | `#a3e635` | highlight words, markers, check chips |
| `--leaf` | `#16a34a` | success/review labels |
| `--ink` | `#221238` | deep purple-black body ink |
| `--lav` / `--pink-tint` / `--mint-tint` / `--cream` | `#f5f2fc` / `#fdf2f8` / `#ecfdf3` / `#fff7e8` | section/card tints |
| `--grad-hero` | radial + 118° linear, `#6d18e2 → #7d2ee2 → #3f7bfc` | hero + loader background |
| `--grad-cta` | `#5b16d8 → #a21caf → #f23b8c` | agency panel, contact card, quote block |
| `--grad-pill` | `#5b16d8 → #9333ea` | pill buttons, active chips |

Radii: 1.9–2.4 rem for cards, 999 px pills. Shadows are purple-tinted and soft.

## Type

- **Plus Jakarta Sans** 400–800 — everything (headlines are 800, tight `-0.02em` tracking)
- **JetBrains Mono** — browser-bar URLs and repository names only
- **Caveat** 600/700 — hand-drawn annotations (“the specs — non-negotiable”, “no newsletter, no CRM — straight to me”)

## Motion

| Animation | Where | Notes |
| --- | --- | --- |
| brand loader | first paint | logo pop + ring spin, ~1.1 s (0.5 s on repeat visits), hard-capped at 3 s, removed after fade |
| `.rise` stagger | hero children | 0.8 s rise, delays via `--d` custom property |
| marker draw | hero underline | SVG stroke-dashoffset, starts ~1 s in |
| `floaty` | hero art, stickers, about art, contact art | 3.6–6 s, alternating delays |
| `drift` blobs | hero + contact background | 14 s scale/translate |
| hover lift + tilt | work cards | 0.5 s `cubic-bezier(.22,.61,.36,1)` |
| screenshot zoom | work card images | 0.8 s on hover |
| `.reveal` stagger | every section/card | IntersectionObserver, per-card `--rd` delay, unobserved after fire |

`prefers-reduced-motion: reduce` disables all of the above (loader removed entirely).

## Imagery

- `work-*.jpg` — real screenshots captured from the live websites at **1440×900 (16:10)** so every
  browser-frame card crops identically with zero distortion. Two custom domains
  (bharatelectrosafe.com, ibsinfra.com) are geo-restricted from some networks; they were captured
  against the real domains via a remote rendering service.
- `hero-3d.jpg` — glossy 3D “website under construction” scene: browser window, layout blocks,
  hot-pink bolt, cursor, lime squiggle (no fintech props, no coins).
- `portrait.jpg` — the character: fair skin, oval face, black hair, glasses, plain casual shirt.
  Used in the open-source identity chip.
- `about-3d.jpg` — the same character at a desk building a website.
- `cta-3d.jpg` — purple paper plane + envelopes for the contact card.
- `og.jpg` — 1200×630 social card built from the brand gradient, logo mark, hero art and typography.
- Hand-drawn arrows/underlines are inline SVG paths; handwriting is Caveat.

The logo (`favicon.svg` / `logo-mark.svg`) is a geometric lowercase “a” (ring + stem, stroke-based)
with a 4-point pink spark on the purple→blue gradient tile — no font dependency, scalable anywhere.

## Accessibility

- Semantic landmarks (`nav`, `main`, `section[aria-label]`, `footer`)
- Filter chips use `aria-pressed`; icon-only links carry `aria-label`s; form fields have labels
- Form status uses `role="status" aria-live="polite"`
- Visible `:focus-visible` rings (3 px purple, offset)
- All images have `alt` text (decorative art uses `aria-hidden`)
- Color contrast: body ink `#221238` on white ≥ 13:1; white on `--brand` ≥ 5.5:1
- Reduced-motion support as above; sticky footer via `min-height: 100svh` flex column

## SEO, indexing & performance (Dec 2026)

Indexing:
- Canonical tag on every page (home + 9 case studies) — any mirror (e.g. a vercel.app deployment of this repo) consolidates to www.dev-aditya.com.
- `robots` meta on every page: `index, follow, max-image-preview:large, max-snippet:-1`.
- JSON-LD structured data: WebSite + Person (with sameAs → LinkedIn, GitHub) on the homepage; BreadcrumbList + Article (author, dates, image) on every case study.
- sitemap.xml now carries `<lastmod>` for all 10 URLs. robots.txt already points to it.
- One h1 per page; unique title + description + og/twitter tags everywhere.

Performance:
- 800w `srcset` variants generated (sharp, mozjpeg q78) for hero, services/about/process art and all 9 work screenshots; `sizes` tuned to rendered widths (540px floats, 370px cards, 92vw mobile). Phones now fetch ~35KB images instead of ~120KB ones.
- Hero preload upgraded to `imagesrcset` + `imagesizes` so it always preloads the exact candidate the browser will pick.
- og.jpg compressed 489KB → 61KB (sharing fetches, not page load — but crawlers notice).
- Script stays `defer` at end of body; fonts keep `display=swap` + preconnects; loader is capped and skipped on repeat visits.

## Performance & indexing hardening (Dec 2026)

- **Fonts trimmed to used weights**: Plus Jakarta Sans 400/600/700/800 (500 was never declared), JetBrains Mono 400/700 (500 unused). Two fewer font files to download before text paint.
- **Contrast token**: `--punch-ink: #d81a70` for small pink text on light backgrounds — #f23b8c measured ~3.6:1 (fails WCAG AA for small text); new token passes at ~4.8:1. Applied to `.principle .num`.
- **CLS**: case-study hero images now carry explicit `width="1440" height="900"`; work-card grids were already protected by the 16/10 `aspect-ratio` container.
- **Loader**: first visit 1150ms → 900ms, repeat visits 500ms → 350ms. Brand moment kept, dead time cut.
- **vercel.json**: 7-day + stale-while-revalidate caching on `/assets/*` and icons; 1-hour on sitemap. Filenames are unhashed, so no `immutable` — updates propagate within a week.
- **404.html**: branded, noindex, absolute asset paths (served at any missing URL depth by Vercel).
- **llms.txt**: machine-readable site summary for AI crawlers (services, all case-study URLs, contact).
- **Images**: verified already optimally compressed — a full q80 recompression pass yielded only -3% (and 10 files got larger), so originals kept.
- Off-page SEO is documented in `docs/BACKLINKS.md` (client credit links, Search Console steps, LinkedIn plan).
