# Deployment — GitHub Pages

## Current setup

- Repository: `hello-aditya-dev/aditya-portfolio-site`
- Serving: GitHub Pages from the **`main` branch, root path**
- URL: **https://hello-aditya-dev.github.io/aditya-portfolio-site/**
- `.nojekyll` is committed so GitHub serves files exactly as pushed (no Jekyll processing)

## How it was enabled

Settings → Pages → Build and deployment → Source: **Deploy from a branch** → Branch: `main` / `(root)`.

Equivalent API call used during setup:

```bash
curl -X POST \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Accept: application/vnd.github+json" \
  https://api.github.com/repos/hello-aditya-dev/aditya-portfolio-site/pages \
  -d '{"source":{"branch":"main","path":"/"}}'
```

## Publishing an update

```bash
git add -A
git commit -m "update: <what changed>"
git push origin main
```

Pages rebuilds automatically; changes are typically live in 1–2 minutes.
Hard-refresh (Ctrl/Cmd+Shift+R) if you see a stale page.

## Using a custom domain (optional)

1. Add a `CNAME` file at the repo root containing the domain, e.g. `www.dev-aditya.com`.
2. At your DNS provider add:
   - `A` records for the apex → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - or a `CNAME` record for `www` → `hello-aditya-dev.github.io`
3. Settings → Pages → Custom domain → enter the domain → wait for the DNS check → enable **Enforce HTTPS**.

Because all asset links in this site are relative (`assets/…`), the site works identically on
`*.github.io` subpaths and on a custom domain root.

## Troubleshooting

- **404 on the site** — confirm Pages shows "Deployed from branch main" and the last commit is green.
- **CSS/JS not loading** — confirm paths stay relative (no leading `/`); this matters under the `/aditya-portfolio-site/` subpath.
- **Changes not showing** — check the Pages build log (Settings → Pages → latest deployment) and hard-refresh.
