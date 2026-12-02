# Backlinks & Indexing Playbook

On-page SEO is done (canonicals, JSON-LD, sitemap, robots, meta). What moves rankings now is **off-page**: real sites linking to dev-aditya.com. Two of those links already exist in waiting — your clients. This file has the copy-paste assets.

## 1. The client credit link (highest value, lowest effort)

Bharat Electrosafe and IBS Infra are real, live businesses. A "built by" credit line in their footer is a legitimate, followed link from a real domain — exactly what Google wants to see. Paste-ready snippet for their developer (or for them to send to whoever manages their site):

```html
<!-- footer credit — paste before </footer> or in the footer nav -->
<a href="https://www.dev-aditya.com/" title="Website designed and built by Aditya">Website by Aditya</a>
```

Styling note: tell them it should match their footer link style — small, muted, one line. No rel="nofollow" needed; a credit link from a client is an endorsement, not an ad.

### Email 1 — Bharat Electrosafe

> Subject: Small favour — a credit line on the site
>
> Hi [Name],
>
> Hope the site's been working well for the team. One small thing that would help me a lot: a one-line credit in the footer — "Website by Aditya" linking to dev-aditya.com.
>
> It's how freelance developers get found — most of my new work comes from people seeing sites I've built. Happy to return the favour anytime you need changes on the site, no charge for small ones.
>
> If your team handles the site, the snippet is one line of HTML — I can send it exactly as needed, or make the change myself if you prefer.

### Email 2 — Manish Singh, IBS Infra

> Subject: Quick request about the IBS website footer
>
> Hello Mr. Singh,
>
> The site's been live for a while now — hope enquiries have been steady. I wanted to ask a small favour: adding "Website by Aditya" with a link to dev-aditya.com in the footer.
>
> Most of my clients find me through sites I've already built, so that one line helps me a lot. If it's easier, I can add it myself and show you the change before anything goes live — takes five minutes.

Then ask both: "any partner, supplier or association sites you're on — a member directory, a vendor list? One more link from their domain helps us both."

## 2. Profiles that accept a website link (do once, ~40 minutes)

- **GitHub profile bio** (github.com/hello-aditya-dev) — add dev-aditya.com to bio + website field + pin the portfolio repo
- **LinkedIn** — add dev-aditya.com to the Websites field (Contact info), and the Featured section: link the site + 2 best case studies
- **Google Business Profile** — create as a sole-proprietor service business in Delhi ("Website designer"). Free, and gets you into local search + maps
- **Free directories** — JustDial, Sulekha (India, freelancer services), Indie Hackers, Hacker News "Who is hiring" freelancer threads when relevant. One profile each, done in an evening

## 3. Search Console (10 minutes, do today)

1. Go to search.google.com/search-console → add a **Domain property** for `dev-aditya.com`
2. Verify with the DNS TXT record (registrar's DNS panel) — covers www and apex in one shot
3. Submit the sitemap: `https://www.dev-aditya.com/sitemap.xml`
4. URL Inspection → request indexing for: the homepage, bharat-electrosafe, ibs-infra, tradesheet-studio
5. After a week: check Coverage report — all 10 URLs should be "Indexed"

## 4. LinkedIn posts that build links (one per week, ~15 min each)

Don't post "check out my site". Post the story, link the case study:

1. "A manufacturer's catalogue lived in WhatsApp PDFs for years. Here's what I did about it." → bharat-electrosafe case study link
2. "Six divisions, one company, zero clarity. This is how the website now does the explaining." → ibs-infra case study link
3. "Your client's site needs shipping, not another meeting. Here's how I plug into agencies." → home page link (agency panel anchor)

Each post = a followed link from linkedin.com plus reach with the exact buyers (founders, agency owners).

## 5. What NOT to do

- No link farms, no "submit to 500 directories" services, no buying links — penalties cost more than the links are worth
- No spamming contact forms of agencies with "I built this, link me"
- No rewriting client sites to stuff links — one footer credit is the ask
