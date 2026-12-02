# Design Notes — the "slice-inspired" system

The visual direction is an homage to the brand aesthetic popularised by slice.bank.in
(vivid purple→blue gradients, hot-pink punches, lime accents, chunky rounded cards, pill
buttons, floating 3D toys). This is a personal-portfolio study, not an official asset of slice.

## Tokens (see `assets/css/style.css`)

| Token | Value | Use |
| --- | --- | --- |
| `--brand` | `#5b16d8` | primary purple — buttons, links, accents |
| `--brand-deep` | `#3c0f96` | wordmark, strong text on light |
| `--punch` | `#f23b8c` | hot pink — marker strokes, dots, stars |
| `--lime` | `#a3e635` | highlight words, "live" buttons, check chips |
| `--leaf` | `#16a34a` | success/review labels |
| `--ink` | `#221238` | deep purple-black body ink |
| `--lav` | `#f5f2fc` | lavender section/card tint |
| `--pink-tint` / `--mint-tint` / `--cream` | `#fdf2f8` / `#ecfdf3` / `#fff7e8` | card tints |
| `--grad-hero` | radial + 118° linear, `#6d18e2 → #7d2ee2 → #3f7bfc` | hero background |
| `--grad-cta` | `#5b16d8 → #a21caf → #f23b8c` | agency strip, contact card, quote block |
| `--grad-pill` | `#5b16d8 → #9333ea` | pill buttons, active chips |

Radii: 1.9–2.4 rem for cards, 999 px pills. Shadows are purple-tinted and soft
(`0 24px 50px -22px rgba(91,22,216,.4)`).

## Type

- **Plus Jakarta Sans** 400–800 — everything (headlines are 800, tight `-0.02em` tracking)
- **JetBrains Mono** — browser-bar URLs and repository names only

Headlines use `clamp(2.1rem, 4.6vw, 3.4rem)`; the hero `clamp(2.4rem, 4.6vw, 4rem)`.

## Motion

| Animation | Where | Notes |
| --- | --- | --- |
| `floaty` (translateY ±16px + slight rotate) | hero art, bolt, about art, contact art | 3.6–6 s, alternating delays |
| `marquee` (translateX −50%) | capability marquee | 28 s linear, pauses on hover |
| `drift` blobs | hero + contact background | 14 s scale/translate |
| hover lift + tilt (`translateY(-8px) rotate(-0.6deg)`) | work cards | 0.5 s `cubic-bezier(.22,.61,.36,1)` |
| screenshot zoom (`scale(1.035)`) | work card images | 0.8 s on hover |
| `.reveal` + IntersectionObserver | every section/card | fires once at −60 px viewport margin |

`prefers-reduced-motion: reduce` disables all of the above.

## Imagery

- `work-*.jpg` — real screenshots captured from the live websites at 1440×900, optimized to
  1280 px JPEG q80. Bharat Electrosafe uses the official GitHub repo social card because the
  primary domain is geo-restricted from some networks.
- `hero-3d.jpg`, `bolt-3d.jpg`, `tools-3d.jpg`, `about-3d.jpg`, `cta-3d.jpg` — AI-generated
  illustrations in a consistent art direction: glossy rounded 3D plastic, purple/pink/lime/gold
  palette, floating coins, squiggles and lightning bolts on gradient or pastel backgrounds.
- `portrait.jpg` — GitHub avatar (used in the open-source identity chip).

The bolt is applied twice via CSS `mask-image: radial-gradient(...)` + `mix-blend-mode: screen`
so it reads as a floating cut-out despite being a flat JPEG.

## Accessibility

- Semantic landmarks (`nav`, `main`, `section[aria-label]`, `footer`)
- Filter chips use `aria-pressed`; icon-only links carry `aria-label`s
- Visible `:focus-visible` rings (3 px purple, offset)
- All images have `alt` text (decorative art uses `alt=""` + `aria-hidden`)
- Color contrast: body ink `#221238` on white ≥ 13:1; white on `--brand` ≥ 5.5:1
- Reduced-motion support as above; the marquee duplicates content with an `sr-only` equivalent
