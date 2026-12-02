/* ============================================================
   aditya — designer & developer · interactions + content data
   ============================================================ */

/* ---------- content ---------- */
const ICON_EXT =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';
const ICON_GH =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>';
const ICON_CHECK =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

const WORKS = [
  {
    slug: "bharat-electrosafe", index: "01", title: "Bharat Electrosafe",
    category: "Industrial · B2B", img: "assets/img/work-bharat.jpg",
    alt: "Bharat Electrosafe website card — electrical insulating mats manufacturer",
    site: "bharatelectrosafe.com",
    blurb: "An industrial manufacturer’s technical catalogue made legible without losing the standards serious buyers need.",
    live: "https://bharatelectrosafe.com/", repo: "https://github.com/hello-aditya-dev/bharat-electrosafe",
    tags: ["strategy", "design", "development"], tint: "tint-lav",
  },
  {
    slug: "ibs-infra", index: "02", title: "IBS Infra",
    category: "B2B Technology Services", img: "assets/img/work-ibs.jpg",
    alt: "IBS Infra website homepage — Systems built around how your business runs",
    site: "ibsinfra.com",
    blurb: "Six service divisions sold through one website — reorganised into one clear, credible sales system.",
    live: "https://ibsinfra.com", repo: "https://github.com/hello-aditya-dev/IBS.com",
    tags: ["strategy", "design", "development"], tint: "tint-pink",
  },
  {
    slug: "strata", index: "03", title: "Strata Architecture Studio",
    category: "Architecture", img: "assets/img/work-strata.jpg",
    alt: "Strata Architecture Studio website — Architecture with consequence",
    site: "strata.studio",
    blurb: "A practice website that reads like the work — considered, structured, free of template noise.",
    live: "https://strata-architecture-studio-snowy.vercel.app/", repo: "https://github.com/hello-aditya-dev/strata-architecture-studio",
    tags: ["design", "development"], tint: "tint-mint",
  },
  {
    slug: "cloudsun", index: "04", title: "CloudSun",
    category: "SaaS · Operations", img: "assets/img/work-cloudsun.jpg",
    alt: "CloudSun website — omnichannel AI front desk product",
    site: "cloudsun.app",
    blurb: "A 24-route call-centre workspace designed without losing the operator. Density and calm at once.",
    live: "https://cloudsun-crm.vercel.app/", repo: "https://github.com/hello-aditya-dev/cloudsun",
    tags: ["product", "design", "development"], tint: "tint-cream",
  },
  {
    slug: "saffron-and-steam", index: "05", title: "Saffron & Steam",
    category: "Hospitality", img: "assets/img/work-saffron.jpg",
    alt: "Saffron and Steam website — hospitality experience design study",
    site: "saffronandsteam.in",
    blurb: "A hospitality concept that sells the feeling of being there — not a menu with photographs.",
    live: "https://saffron-steam-experience-wheat.vercel.app/", repo: "https://github.com/hello-aditya-dev/saffron-steam-experience",
    tags: ["design", "development"], tint: "tint-pink",
  },
  {
    slug: "aarohan-legal", index: "06", title: "Aarohan Legal",
    category: "Legal Services", img: "assets/img/work-aarohan.jpg",
    alt: "Aarohan Legal website — law firm credibility through structure",
    site: "aarohan.legal",
    blurb: "Credibility built without the marketing tactics a law firm is not allowed to use.",
    live: "https://aarohan-legal-six.vercel.app/", repo: "https://github.com/hello-aditya-dev/aarohan-legal",
    tags: ["strategy", "design", "development"], tint: "tint-lav",
  },
  {
    slug: "maosaji", index: "07", title: "Maosaji",
    category: "Hospitality Platform", img: "assets/img/work-maosaji.jpg",
    alt: "Maosaji restaurant platform website",
    site: "maosaji.in",
    blurb: "A cinematic customer site plus a working admin demo for a restaurant in Bilaspur.",
    live: "https://maosaji-restaurant-platform.vercel.app", repo: "https://github.com/hello-aditya-dev/maosaji-restaurant-platform",
    tags: ["design", "development"], tint: "tint-cream",
  },
  {
    slug: "tradesheet", index: "08", title: "Tradesheet Studio",
    category: "Commerce Platform", img: "assets/img/work-tradesheet.jpg",
    alt: "Tradesheet Studio website — wholesale commerce plugin",
    site: "tradesheet.studio",
    blurb: "WooCommerce wholesale plugin: versioned DealPacket quotes, price books and a buyer portal.",
    live: "https://hello-aditya-dev.github.io/tradesheet-studio/", repo: "https://github.com/hello-aditya-dev/tradesheet-studio",
    tags: ["product", "development"], tint: "tint-mint",
  },
  {
    slug: "big-boss-cafe", index: "09", title: "Big Boss Cafe",
    category: "Design Study", img: "assets/img/work-bigboss.jpg",
    alt: "Big Boss Cafe website concept — independent design study",
    site: "bigbosscafe.in",
    blurb: "An independent design study for a cafe in Koni, Bilaspur — atmosphere first, menu second.",
    live: "https://hello-aditya-dev.github.io/big-boss-cafe-website/", repo: "https://github.com/hello-aditya-dev/big-boss-cafe-website",
    tags: ["design"], tint: "tint-lav",
  },
];

const SERVICES = [
  {
    num: "01", tint: "tint-lav", title: "Corporate Website Design & Development",
    desc: "A complete corporate website built around what your organisation offers and what your audience needs to understand. Structure first, then a clear interface and a production-ready frontend.",
    fit: "Organisations whose services are hard to explain in one sentence — multiple divisions, technical buyers, trust-first audiences.",
    items: ["Information architecture", "Homepage + core service pages", "Design system", "Responsive frontend", "Technical SEO basics", "Deployment & handover"],
  },
  {
    num: "02", tint: "tint-pink", title: "Website Redesign & Modernisation",
    desc: "A focused rebuild of an existing website that no longer reflects the business. Keep what works, resolve the structural problems, modernise without discarding credibility.",
    fit: "Companies with SEO equity but a slow, dated, hard-to-navigate site on a painful stack.",
    items: ["Structure & content review", "Reworked navigation", "New visual direction", "Performance & accessibility", "Content migration", "Staged launch + redirects"],
  },
  {
    num: "03", tint: "tint-mint", title: "B2B Landing Pages & Lead Generation",
    desc: "Campaign and service landing pages designed to explain a specific offer and turn qualified visitors into enquiries. One page, one job, a form built to be measured.",
    fit: "Teams running a specific campaign — a new service launch, an industry vertical, a paid-search destination.",
    items: ["Message & offer structure", "Conversion-focused layout", "Enquiry form with validation", "Reusable sections", "Analytics-ready events", "Deployment"],
  },
  {
    num: "04", tint: "tint-cream", title: "Frontend Development",
    desc: "Frontend implementation for teams that already have a design or an existing product. Accessible, maintainable interfaces — faithful to the approved direction.",
    fit: "Product teams with design coverage but needing engineering capacity — dashboards, web apps, component libraries.",
    items: ["Pixel-faithful Figma build", "Component system", "Responsive breakpoints", "Accessibility pass", "Performance tuning", "Documented handover"],
  },
];

const PROCESS = [
  { num: "01", cls: "sn-purple", title: "Discovery & Scope", desc: "Clarify what the organisation offers, who the website is for and what action it should make easier. An agreed scope before any design work begins.", chips: ["Discovery summary", "Scope document", "Plan & milestones"], review: "Scope sign-off" },
  { num: "02", cls: "sn-pink", title: "Structure & Direction", desc: "Map the information architecture and page structure, then agree the visual direction. Structure right early keeps everything else predictable.", chips: ["Sitemap", "Wireframes", "Visual direction"], review: "Direction approved" },
  { num: "03", cls: "sn-lime", title: "Design & Development", desc: "Design and frontend run together. Pages are built on a shared staging site so you review real screens, not static mockups.", chips: ["Staging build", "Design tokens", "Responsive behaviour"], review: "Page approvals" },
  { num: "04", cls: "sn-purple", title: "Review & Refinement", desc: "Refine copy, spacing, responsive behaviour and interaction. Decisions stay documented and easy to follow.", chips: ["Refined pages", "Decision log", "QA checks"], review: "Launch approval" },
  { num: "05", cls: "sn-pink", title: "Testing & Launch", desc: "Performance, accessibility, responsive behaviour, links and metadata — checked, then deployed to production.", chips: ["QA report", "Production deploy", "robots + sitemap"], review: "Live on production" },
  { num: "06", cls: "sn-lime", title: "Handover & Support", desc: "Organised code, deployment details and a clear handover, with a defined support period after launch.", chips: ["Code + docs", "Deployment notes", "Support period"], review: "Handover sign-off" },
];

const PRINCIPLES = [
  { num: "I", title: "Structure before decoration", text: "Information architecture and page hierarchy come first, so the website communicates before a visitor reads a single line." },
  { num: "II", title: "Design that carries intent", text: "Layout, typography, spacing and motion establish credibility and guide attention — never to decorate." },
  { num: "III", title: "Production-ready frontend", text: "Accessible, responsive, maintainable code — faithful to the direction we agreed." },
  { num: "IV", title: "Careful delivery", text: "Performance, accessibility and technical SEO checked before launch, followed by an organised handover." },
];

const DAYTODAY = ["Information architecture", "UI/UX design", "Corporate website design", "Frontend development", "Responsive systems", "Design systems", "Motion and interaction", "Performance optimisation", "Accessibility", "Deployment and handover"];

const REPOS = [
  { name: "paperu", domain: "Desktop systems", lang: "Rust", desc: "A local-first Windows workspace for everyday file work. Your files. Your computer.", url: "https://github.com/hello-aditya-dev/paperu", live: null },
  { name: "Numeris", domain: "Scientific software", lang: "Rust", desc: "Professional statistical software. Built locally. Computed deterministically. Reproducible by design.", url: "https://github.com/hello-aditya-dev/Numeris", live: null },
  { name: "scrapekit", domain: "Open-source tooling", lang: "TypeScript", desc: "Extract useful data from public websites — responsibly, reliably, without the boilerplate. Node.js + TypeScript CLI and library.", url: "https://github.com/hello-aditya-dev/scrapekit", live: null },
  { name: "LandingSentinel", domain: "Platform", lang: "TypeScript", desc: "White-label paid-media landing-page preflight — scans every destination, finds tracking and attribution issues with evidence.", url: "https://github.com/hello-aditya-dev/LandingSentinel", live: "https://landingsentinel.vercel.app" },
  { name: "cloudsun", domain: "AI product", lang: "TypeScript", desc: "Omnichannel AI front desk and shared client inbox — calls, email, WhatsApp, chat and scheduling.", url: "https://github.com/hello-aditya-dev/cloudsun", live: "https://cloudsun-aditya.vercel.app" },
  { name: "aurel-commerce", domain: "Commerce concept", lang: "TypeScript", desc: "AUREL — a premium fictional DTC skincare commerce concept, engineered as a flagship ecommerce demonstration.", url: "https://github.com/hello-aditya-dev/aurel-commerce", live: null },
  { name: "margin-form", domain: "Editorial concept", lang: "TypeScript", desc: "MARGIN / FORM — an editorial education business (courses, products, membership, journal) for independent creatives.", url: "https://github.com/hello-aditya-dev/margin-form", live: null },
  { name: "susu-contracts", domain: "Blockchain", lang: "Rust", desc: "Soroban smart contracts for Susu Protocol — non-custodial rotating savings on Stellar.", url: "https://github.com/hello-aditya-dev/susu-contracts", live: null },
  { name: "richie", domain: "Mobile", lang: "Kotlin", desc: "A Kotlin Android project — the mobile wing of the practice.", url: "https://github.com/hello-aditya-dev/richie", live: null },
];

const MARQUEE = ["corporate websites", "ecommerce", "design systems", "frontend development", "b2b landing pages", "ui/ux design", "information architecture", "performance"];

/* ---------- renderers ---------- */
function renderMarquee() {
  const track = document.getElementById("marquee-track");
  if (!track) return;
  const one = MARQUEE.map(
    (t) => `<span>${t}<span class="sq"></span></span>`
  ).join("");
  track.innerHTML = one + one; // duplicated for a seamless -50% loop
}

function renderWorks() {
  const grid = document.getElementById("work-grid");
  if (!grid) return;
  grid.innerHTML = WORKS.map(
    (w) => `
    <article class="work-card reveal ${w.tint}" data-tags="${w.tags.join(" ")}">
      <a class="browser" href="${w.live ?? w.repo}" target="_blank" rel="noopener noreferrer" aria-label="Open the live ${w.title} website in a new tab">
        <div class="browser-bar">
          <span class="browser-dot d-red"></span><span class="browser-dot d-yellow"></span><span class="browser-dot d-green"></span>
          <span class="browser-url">${w.site}</span>
        </div>
        <img class="browser-img" src="${w.img}" alt="${w.alt}" loading="lazy" width="1280" height="800" />
      </a>
      <div class="work-meta">
        <div>
          <p class="work-cat">${w.index} · ${w.category}</p>
          <h3 class="work-title">${w.title}</h3>
          <p class="work-blurb">${w.blurb}</p>
        </div>
        <div class="work-links">
          ${w.live ? `<a class="icon-btn" href="${w.live}" target="_blank" rel="noopener noreferrer" aria-label="View ${w.title} live site">${ICON_EXT}</a>` : ""}
          ${w.repo ? `<a class="icon-btn ghost" href="${w.repo}" target="_blank" rel="noopener noreferrer" aria-label="${w.title} source code on GitHub">${ICON_GH}</a>` : ""}
        </div>
      </div>
    </article>`
  ).join("");
}

function renderServices() {
  const grid = document.getElementById("services-grid");
  if (!grid) return;
  grid.innerHTML = SERVICES.map(
    (s) => `
    <article class="service-card reveal ${s.tint}">
      <span class="service-num">${s.num}</span>
      <h3>${s.title}</h3>
      <p class="desc">${s.desc}</p>
      <p class="fit-box"><span class="fit-label">right fit</span>${s.fit}</p>
      <div class="chip-row">${s.items.map((d) => `<span class="d-chip">${ICON_CHECK}${d}</span>`).join("")}</div>
    </article>`
  ).join("");
}

function renderProcess() {
  const grid = document.getElementById("process-grid");
  if (!grid) return;
  grid.innerHTML = PROCESS.map(
    (p) => `
    <li class="step-card reveal">
      <div class="step-head">
        <span class="step-num ${p.cls}">${p.num}</span>
        <h3>${p.title}</h3>
      </div>
      <p>${p.desc}</p>
      <div class="step-chips">${p.chips.map((c) => `<span>${c}</span>`).join("")}</div>
      <p class="step-review">${ICON_CHECK} review: ${p.review}</p>
    </li>`
  ).join("");
}

function renderAbout() {
  const pg = document.getElementById("principles-grid");
  if (pg) {
    pg.innerHTML = PRINCIPLES.map(
      (p) => `<div class="principle"><p class="num">${p.num}</p><h3>${p.title}</h3><p>${p.text}</p></div>`
    ).join("");
  }
  const dd = document.getElementById("daytoday");
  if (dd) dd.innerHTML = DAYTODAY.map((s) => `<span>${s}</span>`).join("");
}

function renderRepos() {
  const grid = document.getElementById("repo-grid");
  if (!grid) return;
  grid.innerHTML = REPOS.map(
    (r) => `
    <article class="repo-card reveal">
      <div class="repo-top">
        <h3 class="repo-name">${r.name}</h3>
        <svg class="repo-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>
      </div>
      <p class="repo-domain">${r.domain}</p>
      <p class="repo-desc">${r.desc}</p>
      <div class="repo-foot">
        <span class="repo-lang">${r.lang}</span>
        <a class="repo-btn dark" href="${r.url}" target="_blank" rel="noopener noreferrer" aria-label="${r.name} on GitHub">${ICON_GH}code</a>
        ${r.live ? `<a class="repo-btn limey" href="${r.live}" target="_blank" rel="noopener noreferrer" aria-label="${r.name} live demo">live${ICON_EXT}</a>` : ""}
      </div>
    </article>`
  ).join("");
}

/* ---------- interactions ---------- */
function initFilters() {
  const chips = document.querySelectorAll(".filters .chip");
  if (!chips.length) return;
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle("active", active);
        c.setAttribute("aria-pressed", String(active));
      });
      document.querySelectorAll("#work-grid .work-card").forEach((card) => {
        const tags = (card.dataset.tags || "").split(" ");
        const show = f === "all" || tags.includes(f);
        card.classList.toggle("hidden", !show);
        if (show) {
          card.classList.add("reveal", "in");
        }
      });
    });
  });
}

function initCopyEmail() {
  const btn = document.getElementById("copy-email");
  const toast = document.getElementById("toast");
  if (!btn || !toast) return;
  let toastTimer = null;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };
  btn.addEventListener("click", async () => {
    const email = "work@dev-aditya.com";
    try {
      await navigator.clipboard.writeText(email);
      showToast("Email copied — work@dev-aditya.com");
    } catch {
      showToast("The address is work@dev-aditya.com — select and copy it manually.");
    }
  });
}

function initNavScroll() {
  const nav = document.getElementById("nav");
  if (!nav) return;
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 16);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "-60px 0px" }
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- boot ---------- */
document.getElementById("year").textContent = String(new Date().getFullYear());
renderMarquee();
renderWorks();
renderServices();
renderProcess();
renderAbout();
renderRepos();
initFilters();
initCopyEmail();
initNavScroll();
initReveal();
