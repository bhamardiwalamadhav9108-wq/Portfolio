# MBWriterzzz Blog Platform — Deployment & WordPress Recovery Guide

Target domain: **https://blogs.mbwriterzzz.com**

This application is completely independent from the main portfolio website.

## 1. Architecture
- Standalone **React 19 + TypeScript + Vite 8 + Tailwind CSS v4** static SPA inside `blogs-mbwriterzzz/`.
- Zero external search service, zero runtime backend/database, zero paid APIs.
- Article index metadata lives in `src/data/articles.index.json`; full sanitized HTML bodies lazy-load per article from `public/content/<slug>.json`.
- Media recovered from WordPress lives in `public/media/`.
- `public/sitemap.xml` and `public/robots.txt` are generated deterministically by `scripts/import-wordpress.mjs`.

## 2. Re-importing or Updating from a WordPress Backup
Whenever a newer SQL dump or `wp-content/uploads` archive is available:

```powershell
cd blogs-mbwriterzzz
node scripts/import-wordpress.mjs `
  --sql "<path-to-wordpress.sql>" `
  --uploads "<path-to-wp-content/uploads>" `
  --site-url "https://blogs.mbwriterzzz.com"
```

Useful flags:
- `--inspect` — Read-only summary of detected table prefixes, post counts, and authors (never prints emails or secrets).
- `--prefix wpuv_` — Explicitly select a table prefix when multiple WordPress installations exist in the same SQL dump.
- `--include-drafts` — Include `post_status = 'draft'` posts.
- `--regen-seo` — Regenerate `public/sitemap.xml` and `public/robots.txt` from `src/data/articles.index.json`.

Security guarantees:
- Never reads `wp-config.php` or `wp_options` secrets.
- Never exports `wp_users` email addresses, login tokens, or password hashes.
- Sanitizes imported HTML with a strict allowlist at both import time (`scripts/import-wordpress.mjs`) and render time (`src/lib/sanitize.ts`).

## 3. Build Locally
```powershell
cd blogs-mbwriterzzz
npm install
npm run build
```
Output directory: `blogs-mbwriterzzz/dist/` (includes `.htaccess` and `_redirects`).

## 4. Subdomain Deployment Options for `blogs.mbwriterzzz.com`

### Option A — Hostinger Subdomain (File Manager / FTP)
1. In Hostinger hPanel → **Domains → Subdomains**, create subdomain `blogs` under `mbwriterzzz.com` (e.g., document root `domains/mbwriterzzz.com/public_html/blogs` or the dedicated path Hostinger assigns).
2. Confirm DNS in Hostinger DNS Zone: ensure an `A` record exists for `blogs` pointing to your Hostinger server IP (Hostinger normally creates this automatically when creating a subdomain).
3. Enable **Free SSL (HTTPS)** for `blogs.mbwriterzzz.com` in hPanel → **Security → SSL**.
4. Upload the **contents** of `blogs-mbwriterzzz/dist/` (including hidden file `.htaccess`, `content/`, `media/`, `fonts/`, `sitemap.xml`, `robots.txt`) into the subdomain's document root. Do **not** upload into the main portfolio's root directory.

### Option B — Netlify / Vercel / Cloudflare Pages
1. Create a new site connected to this repository.
2. Set **Base directory**: `blogs-mbwriterzzz`.
3. Set **Build command**: `npm run build`.
4. Set **Publish / Output directory**: `dist`.
5. Add custom domain `blogs.mbwriterzzz.com` in the host dashboard, then add the exact `CNAME` record provided by that host in `mbwriterzzz.com` DNS settings.
6. HTTPS/SSL is provisioned automatically once DNS propagates.
7. SPA fallback is already included (`public/_redirects` for Netlify/Cloudflare Pages).

## 5. Optional Portfolio Integration (Not Auto-Applied)
To keep the main portfolio isolated, no portfolio route or section was altered. When ready, add a simple external link pointing to `https://blogs.mbwriterzzz.com/` inside the portfolio's `navigation.ts` or `MBWriterzzz` project entry.
