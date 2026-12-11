#!/usr/bin/env node
/**
 * Automatic Portfolio & Blog Builder
 * Scans HTML files in the project and automatically regenerates:
 *  1. sitemap.xml (every public page & /blog/<slug> post, excluding utility/template files)
 *  2. blog.html (blog index cards & category filters from /blog/*.html articles)
 *  3. .htaccess (clean URLs, HTTPS redirect & 301 redirects for Apache/cPanel hosts)
 *
 * Usage:
 *   node scripts/build-site.js
 *   (Runs automatically on Vercel build and via GitHub Actions on push to main)
 */

const fs = require("fs");
const path = require("path");

const ROOT_DIR = path.resolve(__dirname, "..");
const SITE_URL = process.env.SITE_URL || "https://abhishek-jain-seo.vercel.app";

const EXCLUDED_PREFIXES = ["_"];
const EXCLUDED_DIRS = new Set([".git", ".github", ".vercel", "node_modules", "scripts", "assets", "images"]);

function isExcludedFile(relPath) {
  const base = path.basename(relPath);
  return EXCLUDED_PREFIXES.some((p) => base.startsWith(p));
}

function walkHtmlFiles(dir, prefix = "") {
  if (!fs.existsSync(dir)) return [];
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || EXCLUDED_DIRS.has(entry.name)) continue;
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walkHtmlFiles(full, rel));
    } else if (entry.isFile() && entry.name.endsWith(".html") && !isExcludedFile(rel)) {
      results.push(rel.replace(/\\/g, "/"));
    }
  }
  return results;
}

function toCleanRoute(relHtml) {
  if (relHtml === "index.html") return "/";
  return "/" + relHtml.replace(/\.html$/i, "");
}

function getPriority(route) {
  if (route === "/") return "1.0";
  if (route === "/blog") return "0.95";
  if (route.startsWith("/blog/")) return "0.9";
  if (route === "/service" || route === "/results" || route === "/contact") return "0.85";
  if (route.startsWith("/service/")) return "0.8";
  return "0.75";
}

function extractMeta(html, fallbackTitle) {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']/i);
  const catMatch = html.match(/<meta\s+name=["']blog-category["']\s+content=["']([\s\S]*?)["']/i);
  const badgeMatch = html.match(/<meta\s+name=["']blog-badge["']\s+content=["']([\s\S]*?)["']/i);

  const rawTitle = titleMatch ? titleMatch[1].replace(/\s+/g, " ").trim() : fallbackTitle;
  const cleanTitle = rawTitle.replace(/\s*\|\s*.*Abhishek Jain.*$/i, "").trim() || fallbackTitle;
  const description = descMatch
    ? descMatch[1].replace(/\s+/g, " ").trim()
    : "Practical guide on SEO, organic traffic, local search, and AI search (AEO/GEO).";
  const category = catMatch ? catMatch[1].trim().toLowerCase() : "blog-seo";
  const badge = badgeMatch ? badgeMatch[1].trim() : "SEO Guide";

  return { title: cleanTitle, description, category, badge };
}

function generateSitemap(htmlFiles) {
  const routes = new Set(["/", "/blog"]);
  for (const file of htmlFiles) {
    routes.add(toCleanRoute(file));
  }

  const sortedRoutes = Array.from(routes).sort((a, b) => {
    if (a === "/") return -1;
    if (b === "/") return 1;
    return a.localeCompare(b);
  });

  const lastmod = new Date().toISOString().split("T")[0];
  const entries = sortedRoutes
    .map(
      (route) =>
        `  <url><loc>${SITE_URL}${route === "/" ? "/" : route}</loc><lastmod>${lastmod}</lastmod><priority>${getPriority(route)}</priority></url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
  fs.writeFileSync(path.join(ROOT_DIR, "sitemap.xml"), xml, "utf8");
  return sortedRoutes;
}

function generateBlogHub(blogFiles) {
  const posts = blogFiles
    .filter((f) => f.startsWith("blog/") && !path.basename(f).startsWith("_"))
    .map((relFile) => {
      const slug = path.basename(relFile, ".html");
      const fullPath = path.join(ROOT_DIR, relFile);
      const html = fs.readFileSync(fullPath, "utf8");
      const fallback = slug
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
      const meta = extractMeta(html, fallback);
      return {
        slug,
        route: `/blog/${slug}`,
        ...meta
      };
    });

  const cardsHtml =
    posts.length > 0
      ? posts
          .map(
            (p) => `        <article class="card" data-category="${escapeAttr(p.category)}">
          <div class="card-num">${escapeHtml(p.badge.toUpperCase())}</div>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.description)}</p>
          <a href="${escapeAttr(p.route)}" class="card-link">Read Article &rarr;</a>
        </article>`
          )
          .join("\n\n")
      : `        <article class="card" data-category="blog-seo">
          <div class="card-num">AUTO-SYNC READY</div>
          <h3>Add Any .html File Inside /blog/</h3>
          <p>Drop a new HTML article into the blog/ folder and push to GitHub to publish it automatically in the hub and sitemap.</p>
          <a href="/contact" class="card-link">Request an SEO Audit &rarr;</a>
        </article>`;

  const blogHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta name="google-site-verification" content="gb8zI1pXaGFLtMHu4K84HN53Yynrc1VwxJXQn6mF-Ic" />
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SEO Blog &amp; Organic Growth Guides | Abhishek Jain</title>
  <meta name="description" content="Practical SEO, Local Search, Technical Indexing, and AI Search (AEO/GEO) guides by Delhi SEO consultant Abhishek Jain." />
  <link rel="canonical" href="${SITE_URL}/blog" />
  <meta property="og:title" content="SEO Blog &amp; Organic Growth Guides | Abhishek Jain" />
  <meta property="og:description" content="Practical SEO, Local Search, Technical Indexing, and AI Search (AEO/GEO) guides by Abhishek Jain." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${SITE_URL}/blog" />
  <meta property="og:image" content="${SITE_URL}/images/logo.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" type="image/png" href="/images/favicon.png" />
  <link rel="stylesheet" href="/assets/style.css" />
  <script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Abhishek Jain SEO & Digital Marketing Blog",
    url: `${SITE_URL}/blog`,
    author: {
      "@type": "Person",
      name: "Abhishek Jain",
      url: SITE_URL
    }
  })}</script>
</head>
<body>
  <div id="shared-header"></div>

  <main>
    <section class="page-hero">
      <div class="container">
        <div class="breadcrumb"><a href="/">Home</a> <span>/</span> <span>SEO Blog</span></div>
        <div class="pill-dark"><span class="pill-dot"></span>SEO Blog &amp; Organic Growth Guides</div>
        <h1>Search Guides Built to Drive Qualified Traffic &amp; Enquiries</h1>
        <p>
          Actionable guides on local SEO, technical indexing, and AI Overviews (AEO/GEO)—automatically synced from every published article.
        </p>
      </div>
    </section>

    <section>
      <div class="container">
        <div class="filter-bar" role="tablist" aria-label="Filter Blog Articles">
          <button type="button" class="filter-btn active" data-filter="all">All Articles</button>
          <button type="button" class="filter-btn" data-filter="local-seo">Local SEO</button>
          <button type="button" class="filter-btn" data-filter="blog-seo">SEO &amp; Content</button>
          <button type="button" class="filter-btn" data-filter="ai-search">AEO &amp; GEO</button>
        </div>

        <div class="grid-3">
${cardsHtml}
        </div>
      </div>
    </section>
  </main>

  <div id="shared-footer"></div>
  <script src="/assets/site-layout.js"></script>
  <script src="/assets/app.js"></script>
</body>
</html>
`;

  fs.writeFileSync(path.join(ROOT_DIR, "blog.html"), blogHtml, "utf8");
  return posts;
}

function generateHtaccess() {
  const htaccess = `# Auto-generated Clean URLs, HTTPS & 301 Redirect Rules
RewriteEngine On

# Force HTTPS when behind reverse proxy / SSL
RewriteCond %{HTTPS} !=on
RewriteCond %{HTTP:X-Forwarded-Proto} !https
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# 301 Redirect old /services URLs to canonical /service URLs
RewriteRule ^services/?$ /service [L,R=301,NC]
RewriteRule ^services/([a-zA-Z0-9_-]+)/?$ /service/$1 [L,R=301,NC]

# Serve /service and /blog hubs cleanly before directory matching
RewriteRule ^service/?$ /service.html [L,NC]
RewriteRule ^blog/?$ /blog.html [L,NC]
RewriteRule ^proof/?$ /results.html [L,NC]

# Serve existing files directly
RewriteCond %{REQUEST_FILENAME} -f
RewriteRule ^ - [L]

# Clean URLs: resolve /about -> /about.html or /blog/post-slug -> /blog/post-slug.html
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^(.+?)/?$ $1.html [L]

# Custom 404 fallback
ErrorDocument 404 /index.html
`;
  fs.writeFileSync(path.join(ROOT_DIR, ".htaccess"), htaccess, "utf8");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, "&#39;");
}

const allHtml = walkHtmlFiles(ROOT_DIR);
const routes = generateSitemap(allHtml);
const posts = generateBlogHub(allHtml);
generateHtaccess();

console.log(`Synced ${routes.length} routes into sitemap.xml`);
console.log(`Synced ${posts.length} blog posts into blog.html`);
console.log("Generated .htaccess");
