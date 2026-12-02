# Content Guide — how to edit every piece of this site

## Where things live

| Content | File | Notes |
| --- | --- | --- |
| Hero headline, sub, CTAs, meta line | `index.html` | the `.hero-copy` block |
| Hero stickers + handwritten note | `index.html` | `.sticker` spans and `.hero-note` |
| Work cards (9) | `assets/js/main.js` | the `WORKS` array — includes `result` (outcome line) and `caseStudy` (link) |
| Case-study pages (9) | `case-studies/*.html` | one page per project; copy is in each HTML file |
| Testimonials | `index.html` | the `.proof` block |
| Services (4) + agency panel | `assets/js/main.js` + `index.html` | `SERVICES` array; agency panel (full / part-time / overflow) is static HTML |
| Process (6 stages) | `assets/js/main.js` | the `PROCESS` array |
| Principles + day-to-day | `assets/js/main.js` | `PRINCIPLES`, `DAYTODAY` |
| Open-source repos (9 curated) | `assets/js/main.js` | the `REPOS` array |
| About story | `index.html` | the `.about-copy` block |
| Contact copy + form | `index.html` | the `#contact` section |
| Footer | `index.html` | |

## Editing a work card

Each entry in `WORKS`:

```js
{
  index: "01",                      // shown in the meta line
  title: "Bharat Electrosafe",
  category: "Industrial · B2B",
  img: "assets/img/work-bharat.jpg", // keep 1440×900 (16:10) to avoid cropping surprises
  site: "bharatelectrosafe.com",     // shown in the fake browser bar
  blurb: "One or two sentences of story — problem, then what you built.",
  live: "https://…", repo: "https://github.com/…",   // repo or live may be null
  tags: ["strategy", "design", "development"],        // matches the filter chips
  tint: "tint-lav",                  // tint-lav | tint-pink | tint-mint | tint-cream
}
```

Filters show only what the cards declare — counts update themselves (they are computed from
the array, never hard-coded numbers on the page).

## The contact form

- Destination email: `form.action` in `index.html` (FormSubmit AJAX endpoint) and the fallback
  text in `assets/js/main.js` (`initContactForm`).
- Fields: name, email, company (optional), budget, message. A honeypot field `_honey` is included.
- First submission ever triggers an activation email to the destination address — click Activate
  once, then delivery is automatic.
- On failure the form shows a direct-email fallback; the copy-to-clipboard button is independent.

## Images

| File | Used for | Replace with |
| --- | --- | --- |
| `assets/img/work-*.jpg` | work cards | real screenshots, 1440×900, JPEG q80–85 |
| `assets/img/hero-3d.jpg` | hero art | 16:10 glossy 3D scene (no text) |
| `assets/img/portrait.jpg` | gh-chip avatar | square character portrait |
| `assets/img/about-3d.jpg` | about art | 3:4 character scene |
| `assets/img/cta-3d.jpg` | contact art | 4:3 object scene |
| `assets/img/og.jpg` | social previews | 1200×630 brand card |

Keep the filenames and everything just works. Update `width`/`height` attributes if you change
dimensions.

## Copy voice

Short version: talk like a person who builds things. Concrete over abstract, stories over
feature lists, honest over inflated. No vanity counters (no repo totals, no "N live sites") —
if a number can't be verified by clicking, it doesn't go on the page.
