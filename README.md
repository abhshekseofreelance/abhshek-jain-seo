# Abhishek Jain — SEO & AI Search Consultant (`abhishek-jain-seo.vercel.app`)

Clean, responsive static website built for fast loading, mobile usability, local Delhi SEO, and AI Overview (AEO/GEO) visibility.

## Automatic Sync System
Every time you add, edit, or remove an HTML page (including new posts inside `blog/`), `scripts/build-site.js` runs automatically on Vercel deploy (and via GitHub Actions if enabled) to regenerate:
- `sitemap.xml` — All clean canonical URLs
- `blog.html` — Blog hub cards & category filters
- `.htaccess` — HTTPS enforcement, clean URLs & 301 redirects

## Adding a New Location Blog
1. Drop a new `.html` article inside `blog/` (for example, `blog/best-seo-freelancer-in-noida.html`) using the same structure as `blog/best-seo-freelancer-in-delhi.html`.
2. Commit to `main`. Vercel automatically updates `/blog`, `/sitemap.xml`, and `.htaccess` during deployment.
