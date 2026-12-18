/* ============================================================
   aditya — designer & developer · content data + interactions
   Dependency-free. Everything renders from the arrays below;
   static copy lives in index.html.
   ============================================================ */

/* ---------- icons ---------- */
const ICON_EXT =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';
const ICON_GH =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>';
const ICON_CHECK =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
const ICON_ARROW =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

/* ---------- work ----------
   Every screenshot is captured from the live site at 1440×900. */
const WORKS = [
  {
    index: "01", title: "Bharat Electrosafe",
    category: "Industrial · B2B", img: "assets/img/work-bharat.jpg",
    alt: "Bharat Electrosafe website — industrial safety products for workplaces and infrastructure",
    site: "bharatelectrosafe.com",
    blurb: "An electrical-safety manufacturer whose catalogue lived in PDFs and phone calls. I built the website their buyers needed: IS standards up front and every mat's spec sheet easy to find.",
    result: "IS standards up front and an enquiry route on every product",
    caseStudy: "case-studies/bharat-electrosafe.html",
    live: "https://bharatelectrosafe.com/", repo: "https://github.com/hello-aditya-dev/bharat-electrosafe",
    tags: ["strategy", "design", "development"], tint: "tint-paper", spot: "assets/img/spot-bharat-240.jpg",
  },
  {
    index: "02", title: "IBS Infra",
    category: "B2B Technology Services", img: "assets/img/work-ibs.jpg",
    alt: "IBS Infra website — systems built around how your business runs",
    site: "ibsinfra.com",
    blurb: "Six service divisions, one company, zero clarity. I reorganised it all into a website that sells the way their engineers talk — plain, specific, credible.",
    result: "Six divisions, one clear story — each with its own page",
    caseStudy: "case-studies/ibs-infra.html",
    live: "https://ibsinfra.com", repo: "https://github.com/hello-aditya-dev/IBS.com",
    tags: ["strategy", "design", "development"], tint: "tint-clay", spot: "assets/img/spot-ibs-240.jpg",
  },
  {
    index: "03", title: "Strata Architecture Studio",
    category: "Architecture", img: "assets/img/work-strata.jpg",
    alt: "Strata Architecture Studio website — architecture with consequence",
    site: "strata.studio",
    blurb: "Every architecture studio uses the same dense portfolio template. Strata got the opposite: a site with as much restraint as the buildings themselves.",
    result: "Project pages built to be read, not skimmed",
    caseStudy: "case-studies/strata-architecture-studio.html",
    live: "https://strata-architecture-studio-snowy.vercel.app/", repo: "https://github.com/hello-aditya-dev/strata-architecture-studio",
    tags: ["design", "development"], tint: "tint-sage", spot: "assets/img/spot-strata-240.jpg",
  },
  {
    index: "04", title: "CloudSun",
    category: "SaaS · Operations", img: "assets/img/work-cloudsun.jpg",
    alt: "CloudSun website — one operational workspace for customer conversations",
    site: "cloudsun.app",
    blurb: "A call-centre workspace with live queues, agent states and escalations all demanding attention at once. The brief: density without the panic.",
    result: "Real product surfaces on the site — no fake dashboard screenshots",
    caseStudy: "case-studies/cloudsun.html",
    live: "https://cloudsun-crm.vercel.app/", repo: "https://github.com/hello-aditya-dev/cloudsun",
    tags: ["product", "design", "development"], tint: "tint-cream", spot: "assets/img/spot-cloudsun-240.jpg",
  },
  {
    index: "05", title: "Saffron & Steam",
    category: "Hospitality", img: "assets/img/work-saffron.jpg",
    alt: "Saffron and Steam website — brunch that knows how to take its time",
    site: "saffronandsteam.in",
    blurb: "A Delhi garden café that sells slow mornings and golden-hour evenings. The site sells the feeling — the menu is almost a side note.",
    result: "The garden sells the visit — the reservation is one tap away",
    caseStudy: "case-studies/saffron-and-steam.html",
    live: "https://saffron-steam-experience-wheat.vercel.app/", repo: "https://github.com/hello-aditya-dev/saffron-steam-experience",
    tags: ["design", "development"], tint: "tint-clay", spot: "assets/img/spot-saffron-240.jpg",
  },
  {
    index: "06", title: "Aarohan Legal",
    category: "Legal Services", img: "assets/img/work-aarohan.jpg",
    alt: "Aarohan Legal website — Indian law, considered with clarity",
    site: "aarohan.legal",
    blurb: "Law firms can't advertise — bar rules say so. Credibility has to come from structure, not marketing tricks. That constraint made the design better.",
    result: "Credibility through structure — no ads, no hype",
    caseStudy: "case-studies/aarohan-legal.html",
    live: "https://aarohan-legal-six.vercel.app/", repo: "https://github.com/hello-aditya-dev/aarohan-legal",
    tags: ["strategy", "design", "development"], tint: "tint-paper", spot: "assets/img/spot-aarohan-240.jpg",
  },
  {
    index: "07", title: "Maosaji",
    category: "Hospitality Platform", img: "assets/img/work-maosaji.jpg",
    alt: "Maosaji restaurant platform website — a Bilaspur favourite, served every day",
    site: "maosaji.in",
    blurb: "A Bilaspur favourite, decades of regulars, and a website that finally matches the thali. Cinematic front, a working admin room behind it.",
    result: "Menu and daily specials updatable in minutes — no developer needed",
    caseStudy: "case-studies/maosaji.html",
    live: "https://maosaji-restaurant-platform.vercel.app", repo: "https://github.com/hello-aditya-dev/maosaji-restaurant-platform",
    tags: ["design", "development"], tint: "tint-cream", spot: "assets/img/spot-maosaji-240.jpg",
  },
  {
    index: "08", title: "Tradesheet Studio",
    category: "Commerce Platform", img: "assets/img/work-tradesheet.jpg",
    alt: "TradeSheet Studio website — the wholesale catalog that becomes an order",
    site: "tradesheet.studio",
    blurb: "Wholesale quotes die in spreadsheets. This WooCommerce plugin turns a price list into a versioned DealPacket your buyer can actually order from.",
    result: "A price list becomes a versioned DealPacket buyers can order from",
    caseStudy: "case-studies/tradesheet-studio.html",
    live: "https://hello-aditya-dev.github.io/tradesheet-studio/", repo: "https://github.com/hello-aditya-dev/tradesheet-studio",
    tags: ["product", "development"], tint: "tint-sage", spot: "assets/img/spot-tradesheet-240.jpg",
  },
  {
    index: "09", title: "Big Boss Cafe",
    category: "Design Study", img: "assets/img/work-bigboss.jpg",
    alt: "Big Boss Cafe website concept — chai at ten rupees, atmosphere first",
    site: "bigbosscafe.in",
    blurb: "Chai at ₹10, plastic chairs, right opposite the engineering college. An independent study in atmosphere-first design for a real student canteen.",
    result: "The study that set the house style for hospitality work",
    caseStudy: "case-studies/big-boss-cafe.html",
    live: "https://hello-aditya-dev.github.io/big-boss-cafe-website/", repo: "https://github.com/hello-aditya-dev/big-boss-cafe-website",
    tags: ["design"], tint: "tint-paper", spot: "assets/img/spot-bigboss-240.jpg",
  },
  {
    index: "10", title: "Gaurikrit",
    category: "Sustainable Materials", img: "assets/img/work-gaurikrit.jpg",
    alt: "Gaurikrit website — circular material solutions from natural resources",
    site: "gaurikrit.com",
    blurb: "A Khurja company reimagining cow dung as a resource — eco-paints, logs, briquettes, utility products. I built the website that tells that story with the honesty the material needs.",
    result: "Every product labelled honestly — documented, development or futureline",
    caseStudy: "case-studies/gaurikrit.html",
    live: "https://gaurikrit.com/", repo: "https://github.com/hello-aditya-dev/gaurikrit-website",
    tags: ["design", "development"], tint: "tint-sage", spot: "assets/img/spot-gaurikrit-240.jpg",
  },
];

/* ---------- services ---------- */
const SERVICES = [
  {
    num: "01", tint: "tint-paper", title: "Corporate Website Design & Development",
    desc: "A complete website built around what your organisation offers and what your audience needs to understand. Structure first, then a clear interface, then production-ready code.",
    fit: "Organisations whose services are hard to explain in one sentence — multiple divisions, technical buyers, trust-first audiences.",
    items: ["Information architecture", "Homepage + core service pages", "Design system", "Responsive frontend", "Technical SEO basics", "Deployment & handover"],
  },
  {
    num: "02", tint: "tint-clay", title: "Website Redesign & Modernisation",
    desc: "A focused rebuild of a website that no longer reflects the business. Keep the SEO equity and the credibility, lose the slow stack and the 2014 layout.",
    fit: "Companies with real search traffic but a slow, dated, hard-to-navigate site they're quietly embarrassed by.",
    items: ["Structure & content review", "Reworked navigation", "New visual direction", "Performance & accessibility", "Content migration", "Staged launch + redirects"],
  },
  {
    num: "03", tint: "tint-sage", title: "B2B Landing Pages & Lead Generation",
    desc: "Landing pages built to explain one offer and turn the right visitors into enquiries. One page, one job, a form that's actually worth measuring.",
    fit: "Teams running a specific push — a new service launch, an industry vertical, a paid-search destination.",
    items: ["Message & offer structure", "Conversion-focused layout", "Enquiry form with validation", "Reusable sections", "Analytics-ready events", "Deployment"],
  },
  {
    num: "04", tint: "tint-cream", title: "Frontend Development",
    desc: "Implementation for teams that already have a design or a live product. Accessible, maintainable interfaces — faithful to the approved direction, down to the pixel.",
    fit: "Product teams with design coverage but no engineering hours to spare — dashboards, web apps, component libraries.",
    items: ["Pixel-faithful Figma build", "Component system", "Responsive breakpoints", "Accessibility pass", "Performance tuning", "Documented handover"],
  },
];

/* ---------- process ---------- */
const PROCESS = [
  { num: "01", cls: "sn-clay", title: "Discovery & Scope", desc: "We talk about the business, the audience and the one action the website should make easier. You get a written scope before any design starts — so there are no surprise invoices later.", chips: ["Discovery summary", "Scope document", "Plan & milestones"], review: "Scope sign-off" },
  { num: "02", cls: "sn-ink", title: "Structure & Direction", desc: "I map the pages, the navigation and the content flow, then show you the visual direction. Getting the skeleton right early is what keeps the rest of the project calm.", chips: ["Sitemap", "Wireframes", "Visual direction"], review: "Direction approved" },
  { num: "03", cls: "sn-marigold", title: "Design & Development", desc: "Design and build run together on a staging site you can open any time. You review real screens in a real browser — not static pictures of screens.", chips: ["Staging build", "Design tokens", "Responsive behaviour"], review: "Page approvals" },
  { num: "04", cls: "sn-clay", title: "Review & Refinement", desc: "We tighten copy, spacing, responsive behaviour and the small interactions that make a site feel finished. Every decision is logged so nothing gets lost.", chips: ["Refined pages", "Decision log", "QA checks"], review: "Launch approval" },
  { num: "05", cls: "sn-ink", title: "Testing & Launch", desc: "Performance, accessibility, broken links, metadata — checked properly, then deployed. I stay up watching the logs on launch night so you don't have to.", chips: ["QA report", "Production deploy", "robots + sitemap"], review: "Live on production" },
  { num: "06", cls: "sn-marigold", title: "Handover & Support", desc: "You get the organised code, the docs and the passwords. Then a defined support period, because the week after launch is when real questions show up.", chips: ["Code + docs", "Deployment notes", "Support period"], review: "Handover sign-off" },
];

/* ---------- principles ---------- */
const PRINCIPLES = [
  { num: "I", title: "Structure before decoration", text: "If the information architecture is wrong, no font can save it. We get the skeleton right first, then make it beautiful." },
  { num: "II", title: "Design with a job", text: "Every colour, every space, every pixel of motion exists to guide attention or build trust. If it doesn't, it goes." },
  { num: "III", title: "Code like it's going live — because it is", text: "Accessible, responsive, fast. “It works on my laptop” is not a launch state." },
  { num: "IV", title: "Handover, not hostage", text: "You get the code, the docs and the passwords. If you never need me again, I did it right." },
];

/* ---------- day-to-day ---------- */
const DAYTODAY = ["Information architecture", "UI/UX design", "Corporate websites", "Frontend development", "Design systems", "Motion & interaction", "Performance & accessibility"];

/* ---------- open source archive ---------- */
const REPOS = [
  { name: "paperu", domain: "Desktop systems", lang: "Rust", desc: "A local-first Windows workspace for everyday file work. Your files. Your computer.", url: "https://github.com/hello-aditya-dev/paperu", live: null },
  { name: "Numeris", domain: "Scientific software", lang: "Rust", desc: "Professional statistical software. Built locally. Computed deterministically. Reproducible by design.", url: "https://github.com/hello-aditya-dev/Numeris", live: null },
  { name: "scrapekit", domain: "Open-source tooling", lang: "TypeScript", desc: "Extract useful data from public websites — responsibly, reliably, without the boilerplate. Node.js + TypeScript CLI and library.", url: "https://github.com/hello-aditya-dev/scrapekit", live: null },
  { name: "LandingSentinel", domain: "Platform", lang: "TypeScript", desc: "White-label paid-media landing-page preflight — scans every destination and finds tracking issues with evidence.", url: "https://github.com/hello-aditya-dev/LandingSentinel", live: "https://landingsentinel.vercel.app" },
  { name: "cloudsun", domain: "AI product", lang: "TypeScript", desc: "Omnichannel AI front desk and shared client inbox — calls, email, WhatsApp, chat and scheduling.", url: "https://github.com/hello-aditya-dev/cloudsun", live: "https://cloudsun-aditya.vercel.app" },
  { name: "aurel-commerce", domain: "Commerce concept", lang: "TypeScript", desc: "AUREL — a premium fictional DTC skincare commerce concept, engineered as a flagship ecommerce demonstration.", url: "https://github.com/hello-aditya-dev/aurel-commerce", live: null },
  { name: "margin-form", domain: "Editorial concept", lang: "TypeScript", desc: "MARGIN / FORM — an editorial education business for independent creatives: courses, products, membership, journal.", url: "https://github.com/hello-aditya-dev/margin-form", live: null },
  { name: "susu-contracts", domain: "Blockchain", lang: "Rust", desc: "Soroban smart contracts for Susu Protocol — non-custodial rotating savings on Stellar.", url: "https://github.com/hello-aditya-dev/susu-contracts", live: null },
  { name: "richie", domain: "Mobile", lang: "Kotlin", desc: "A Kotlin Android project — the mobile wing of the practice.", url: "https://github.com/hello-aditya-dev/richie", live: null },
];


/* ============================================================
   renderers
   ============================================================ */
function renderMarquee() {
  const track = document.getElementById("marquee-track");
  if (!track) return;
  // client names read as a trust strip — the brands already on the wall
  const names = WORKS.map((w) => w.title.replace(/&/g, "&amp;"));
  const one = names.map((t) => `<span>${t}<i class="sq"></i></span>`).join("");
  track.innerHTML = one + one; // duplicated for the seamless -50% loop
}

function renderWorks() {
  const grid = document.getElementById("work-grid");
  if (!grid) return;
  grid.innerHTML = WORKS.map((w, i) => `
    <article class="work-card reveal ${w.tint}" data-tags="${w.tags.join(" ")}" style="--rd:${(i % 3) * 0.08}s">
      <a class="browser" href="${w.live ?? w.repo}" target="_blank" rel="noopener noreferrer" aria-label="Open the live ${w.title} website in a new tab">
        <div class="browser-bar">
          <span class="browser-dot d-red"></span><span class="browser-dot d-yellow"></span><span class="browser-dot d-green"></span>
          <span class="browser-url">${w.site}</span>
        </div>
        <div class="browser-frame">
          <img class="browser-img" src="${w.img}" srcset="${w.img.replace(/\.jpg$/, "-800.jpg")} 800w, ${w.img} 1440w" sizes="(max-width: 720px) 92vw, 370px" alt="${w.alt}" loading="lazy" width="1440" height="900" decoding="async" />
        </div>
      </a>
      <div class="work-meta">
        <img class="work-spot" src="${w.spot}" alt="" aria-hidden="true" loading="lazy" width="240" height="240" decoding="async" />
        <div>
          <p class="work-cat">${w.index} · ${w.category}</p>
          <h3 class="work-title">${w.title}</h3>
          <p class="work-blurb">${w.blurb}</p>
          <p class="work-result">${ICON_CHECK}<span>${w.result}</span></p>
          <a class="case-link" href="${w.caseStudy}" aria-label="Read the ${w.title} case study">read the full case study ${ICON_ARROW}</a>
        </div>
        <div class="work-links">
          ${w.live ? `<a class="icon-btn" href="${w.live}" target="_blank" rel="noopener noreferrer" aria-label="View ${w.title} live site">${ICON_EXT}</a>` : ""}
          ${w.repo ? `<a class="icon-btn ghost" href="${w.repo}" target="_blank" rel="noopener noreferrer" aria-label="${w.title} source code on GitHub">${ICON_GH}</a>` : ""}
        </div>
      </div>
    </article>`).join("");
}

function renderServices() {
  const grid = document.getElementById("services-grid");
  if (!grid) return;
  grid.innerHTML = SERVICES.map((s, i) => `
    <article class="service-card reveal ${s.tint}" style="--rd:${(i % 2) * 0.08}s">
      <span class="service-num">${s.num}</span>
      <h3>${s.title}</h3>
      <p class="desc">${s.desc}</p>
      <p class="fit-box"><span class="fit-label">right fit</span>${s.fit}</p>
      <div class="chip-row">${s.items.map((d) => `<span class="d-chip">${ICON_CHECK}${d}</span>`).join("")}</div>
    </article>`).join("");
}

function renderProcess() {
  const grid = document.getElementById("process-grid");
  if (!grid) return;
  grid.innerHTML = PROCESS.map((p, i) => `
    <li class="step-card reveal" style="--rd:${(i % 3) * 0.08}s">
      <div class="step-head">
        <span class="step-num ${p.cls}">${p.num}</span>
        <h3>${p.title}</h3>
      </div>
      <p>${p.desc}</p>
      <div class="step-chips">${p.chips.map((c) => `<span>${c}</span>`).join("")}</div>
      <p class="step-review">${ICON_CHECK} review: ${p.review}</p>
    </li>`).join("");
}

function renderAbout() {
  const pg = document.getElementById("principles-grid");
  if (pg) {
    pg.innerHTML = PRINCIPLES.map((p, i) => `
      <div class="principle" style="--rd:${(i % 2) * 0.06}s">
        <p class="num">${p.num}</p><h3>${p.title}</h3><p>${p.text}</p>
      </div>`).join("");
  }
  const dd = document.getElementById("daytoday");
  if (dd) dd.innerHTML = DAYTODAY.map((s) => `<span>${s}</span>`).join("");
}

function renderRepos() {
  const grid = document.getElementById("repo-grid");
  if (!grid) return;
  grid.innerHTML = REPOS.map((r, i) => `
    <article class="repo-card reveal" style="--rd:${(i % 3) * 0.08}s">
      <div class="repo-top">
        <h3 class="repo-name">${r.name}</h3>
        <svg class="repo-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>
      </div>
      <p class="repo-domain">${r.domain}</p>
      <p class="repo-desc">${r.desc}</p>
      <div class="repo-foot">
        <span class="repo-lang">${r.lang}</span>
        <a class="repo-btn dark" href="${r.url}" target="_blank" rel="noopener noreferrer" aria-label="${r.name} on GitHub">${ICON_GH}code</a>
        ${r.live ? `<a class="repo-btn gold" href="${r.live}" target="_blank" rel="noopener noreferrer" aria-label="${r.name} live demo">live${ICON_EXT}</a>` : ""}
      </div>
    </article>`).join("");
}

/* ============================================================
   interactions
   ============================================================ */

/* loader — brief brand moment; shorter on repeat visits, skipped for reduced motion */
function initLoader() {
  const loader = document.getElementById("loader");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!loader || reduced) {
    if (loader) loader.remove();
    return;
  }
  document.body.classList.add("loading");
  const seen = sessionStorage.getItem("seen-loader");
  const wait = seen ? 350 : 900;
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("done");
      document.body.classList.remove("loading");
      sessionStorage.setItem("seen-loader", "1");
      setTimeout(() => loader.remove(), 600);
    }, wait);
  });
  // hard cap so nobody ever stares at a loader
  setTimeout(() => {
    loader.classList.add("done");
    document.body.classList.remove("loading");
    sessionStorage.setItem("seen-loader", "1");
    setTimeout(() => loader.remove(), 600);
  }, 3000);
}

function initNavScroll() {
  const nav = document.getElementById("nav");
  if (!nav) return;
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 16);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initToTop() {
  const btn = document.getElementById("to-top");
  if (!btn) return;
  const onScroll = () => btn.classList.toggle("show", window.scrollY > Math.max(600, window.innerHeight * 0.55));
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  btn.addEventListener("click", () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });
}

function initMobileMenu() {
  const burger = document.getElementById("nav-burger");
  const menu = document.getElementById("mobile-menu");
  if (!burger || !menu) return;
  const setOpen = (open) => {
    menu.classList.toggle("open", open);
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  burger.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) setOpen(false);
  });
  document.addEventListener("click", (e) => {
    if (menu.classList.contains("open") && !menu.contains(e.target) && !burger.contains(e.target)) setOpen(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 900 && menu.classList.contains("open")) setOpen(false);
  }, { passive: true });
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
          card.classList.add("in");
          card.style.animation = "none";
          card.offsetHeight; // reflow to restart the reveal transition
          card.style.animation = "";
        }
      });
    });
  });
}

function showToast(toast, msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2600);
}

function initCopyEmail() {
  const btn = document.getElementById("copy-email");
  const toast = document.getElementById("toast");
  if (!btn || !toast) return;
  btn.addEventListener("click", async () => {
    const email = "work@dev-aditya.com";
    try {
      await navigator.clipboard.writeText(email);
      showToast(toast, "Email copied — work@dev-aditya.com");
    } catch {
      showToast(toast, "The address is work@dev-aditya.com — copy it from the footer.");
    }
  });
}

/* contact form — posts straight to the inbox via FormSubmit's AJAX endpoint.
   First-ever submission sends an activation email to work@dev-aditya.com
   (one click by the site owner), after which deliveries are automatic. */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const btn = document.getElementById("cf-submit");
  if (!form || !status || !btn) return;

  const setStatus = (msg, isError = false) => {
    status.textContent = msg;
    status.classList.toggle("error", isError);
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    if (!data.get("name") || !data.get("email") || !data.get("message") || !data.get("engagement")) {
      setStatus("Name, email, the working setup and a few sentences about the project — that's all I need.", true);
      return;
    }
    btn.classList.add("loading");
    btn.disabled = true;
    setStatus("");
    try {
      const res = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      });
      const out = await res.json();
      if (res.ok && (out.success === "true" || out.success === true)) {
        btn.classList.remove("loading");
        form.querySelectorAll("input, select, textarea, button").forEach((el) => { el.disabled = true; });
        btn.querySelector(".btn-label").textContent = "Sent — talk soon";
        setStatus("Sent — it's in my inbox. I'll reply within a day, usually faster.");
        showToastInit("Message sent. Talk soon.");
      } else {
        throw new Error("send failed");
      }
    } catch {
      btn.classList.remove("loading");
      btn.disabled = false;
      setStatus("The form couldn't reach my inbox. Email me directly: work@dev-aditya.com", true);
    }
  });

  function showToastInit(msg) {
    const toast = document.getElementById("toast");
    if (toast) showToast(toast, msg);
  }
}

/* ---------- timezone cards — three desks, three clocks ---------- */
const TZ_CITIES = [
  {
    city: "Delhi", zone: "India — where the desk is", tz: "Asia/Kolkata", home: true,
    note: "Desk hours 10:00–19:00 IST. My afternoons are your mornings in London and New York — and launch nights run late when they have to.",
  },
  {
    city: "London", zone: "United Kingdom — EU clients", tz: "Europe/London", home: false,
    note: "My 14:00–19:00 IST is your 09:30–14:30. Calls fit inside your morning; updates land before your day starts.",
  },
  {
    city: "New York", zone: "United States — US clients", tz: "America/New_York", home: false,
    note: "My afternoon is your morning: a brief sent by my 18:00 usually gets an answer by your 09:30. Async by design, never by excuse.",
  },
];
const ICON_SUN =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
const ICON_MOON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

function renderTz() {
  const grid = document.getElementById("tz-grid");
  if (!grid) return;
  grid.innerHTML = TZ_CITIES.map((c) => `
    <article class="tz-card reveal ${c.home ? "tz-home" : ""}">
      ${c.home ? '<span class="tz-badge">home base</span>' : ""}
      <p class="tz-city">${c.city}</p>
      <p class="tz-zone">${c.zone}</p>
      <div class="tz-time-row">
        <p class="tz-time" data-clock="${c.tz}">--:--</p>
        <span class="tz-day" data-day-for="${c.tz}">${ICON_SUN}<span class="tz-day-label">—</span></span>
      </div>
      <p class="tz-note">${c.note}</p>
    </article>`).join("");
}

/* live clocks — every [data-clock] ticks in its own timezone */
function initClocks() {
  const els = document.querySelectorAll("[data-clock]");
  const dayEls = document.querySelectorAll("[data-day-for]");
  if (!els.length) return;

  const fmts = new Map();
  const fmtFor = (tz, hourOnly) => {
    const key = tz + (hourOnly ? "h" : "");
    if (!fmts.has(key)) {
      try {
        fmts.set(key, new Intl.DateTimeFormat("en-GB", {
          timeZone: tz, hour: "2-digit", minute: hourOnly ? undefined : "2-digit",
          hourCycle: "h23",
        }));
      } catch { fmts.set(key, null); }
    }
    return fmts.get(key);
  };

  const tick = () => {
    els.forEach((el) => {
      const f = fmtFor(el.dataset.clock, false);
      if (f) el.textContent = f.format(new Date());
    });
  };

  const labelFor = (h) => (h < 5 ? "after dark" : h < 12 ? "morning" : h < 17 ? "afternoon" : h < 21 ? "evening" : "after dark");
  const tickDays = () => {
    dayEls.forEach((el) => {
      const f = fmtFor(el.dataset.dayFor, true);
      if (!f) return;
      const h = Number(f.format(new Date()).slice(0, 2));
      const night = h < 5 || h >= 21;
      el.classList.toggle("is-night", night);
      el.firstElementChild.outerHTML = night ? ICON_MOON : ICON_SUN;
      const lab = el.querySelector(".tz-day-label");
      if (lab) lab.textContent = labelFor(h);
    });
  };

  tick();
  tickDays();
  setInterval(tick, 30000);
  setInterval(tickDays, 60000);
}

/* stats band — numerals count up the first time they scroll into view */
function initCountUp() {
  const nums = document.querySelectorAll(".stat-num[data-count]");
  if (!nums.length) return;
  const fmt = (el, val) => el.textContent = String(val).padStart(Number(el.dataset.pad || 0), "0");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    nums.forEach((el) => fmt(el, Number(el.dataset.count)));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      io.unobserve(entry.target);
      const el = entry.target;
      const target = Number(el.dataset.count);
      const t0 = performance.now();
      const dur = 1400;
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        fmt(el, Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { rootMargin: "-40px 0px" });
  nums.forEach((el) => io.observe(el));
}

/* scroll progress — one pencil line across the top */
function initProgress() {
  const root = document.documentElement;
  let raf = 0;
  const update = () => {
    raf = 0;
    const max = root.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    root.style.setProperty("--scroll-p", p.toFixed(4));
  };
  window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
}

/* hero proof wall — depth-shifted pointer parallax; fine pointers only, never for reduced motion */
function initHeroParallax() {
  const wall = document.getElementById("proof-wall");
  const hero = document.querySelector(".hero");
  if (!wall || !hero) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (reduced || !fine) return;
  let raf = 0, mx = 0, my = 0;
  const apply = () => {
    raf = 0;
    wall.style.setProperty("--mx", mx.toFixed(3));
    wall.style.setProperty("--my", my.toFixed(3));
  };
  hero.addEventListener("pointermove", (e) => {
    const r = wall.getBoundingClientRect();
    mx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
    my = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
    if (!raf) raf = requestAnimationFrame(apply);
  }, { passive: true });
  hero.addEventListener("pointerleave", () => {
    mx = 0; my = 0;
    if (!raf) raf = requestAnimationFrame(apply);
  });
}

/* ---------- boot ---------- */
document.getElementById("year").textContent = String(new Date().getFullYear());
initLoader();
renderMarquee();
renderWorks();
renderServices();
renderProcess();
renderAbout();
renderRepos();
renderTz();
initNavScroll();
initToTop();
initMobileMenu();
initReveal();
initFilters();
initCopyEmail();
initContactForm();
initClocks();
initHeroParallax();
initCountUp();
initProgress();
