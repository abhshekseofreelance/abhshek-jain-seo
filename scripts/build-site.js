#!/usr/bin/env node
/**
 * Automatic Site Sync Builder (Final Release v3 — Auto Blog Cards with Featured Images)
 * Scans HTML files in the repository and automatically regenerates:
 *  1. sitemap.xml (every public page & /blog/<slug> article)
 *  2. blog.html   (auto-synced blog cards with featured images, metadata & rich JSON-LD @graph)
 *  3. .htaccess   (HTTPS force, clean URLs & 301 redirects for Apache/cPanel)
 *
 * Runs automatically during every Vercel deploy (via vercel.json)
 * and via GitHub Actions on push to main.
 */

const fs = require("fs");
const path = require("path");

const ROOT_DIR = path.resolve(__dirname, "..");
const SITE_URL = (process.env.SITE_URL || "https://abhishek-jain-seo.vercel.app").replace(/\/+$/, "");
const SITE_NAME = "Abhishek Jain SEO";
const GSC_TOKEN = "gb8zI1pXaGFLtMHu4K84HN53Yynrc1VwxJXQn6mF-Ic";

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
  if (route === "/seo-expert-in-india" || route === "/international-seo-consultant" || route === "/locations") return "0.95";
  if (route.startsWith("/seo-expert-in-")) return "0.9";
  if (route === "/blog") return "0.9";
  if (route.startsWith("/blog/")) return "0.9";
  if (route === "/service" || route === "/results" || route === "/contact") return "0.85";
  if (route.startsWith("/service/")) return "0.8";
  return "0.75";
}

function decodeHtml(str) {
  return String(str || "")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&nbsp;/gi, " ")
    .replace(/&mdash;/gi, "—")
    .replace(/&ndash;/gi, "–")
    .replace(/&middot;/gi, "·");
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, "&#39;");
}

function parseAttributes(tagStr) {
  const attrs = {};
  const attrRe = /([a-zA-Z0-9_:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  let m;
  while ((m = attrRe.exec(tagStr)) !== null) {
    attrs[m[1].toLowerCase()] = decodeHtml((m[2] !== undefined ? m[2] : m[3]).replace(/\s+/g, " ").trim());
  }
  return attrs;
}

/**
 * Attribute-order-independent <meta> lookup (supports both name/property before or after content).
 */
function getMetaMap(html) {
  const map = {};
  const metaRe = /<meta\b[^>]*>/gi;
  let m;
  while ((m = metaRe.exec(html)) !== null) {
    const attrs = parseAttributes(m[0]);
    const key = (attrs.name || attrs.property || "").toLowerCase();
    if (key && attrs.content !== undefined && !map[key]) {
      map[key] = attrs.content;
    }
  }
  return map;
}

function normalizeImagePath(imgUrl) {
  if (!imgUrl) return "";
  let clean = imgUrl.trim();
  if (clean.startsWith(SITE_URL + "/")) {
    clean = clean.slice(SITE_URL.length);
  }
  return clean;
}

function findLocalSlugImage(slug) {
  for (const ext of [".webp", ".jpg", ".jpeg", ".png"]) {
    const rel = `/images/${slug}${ext}`;
    if (fs.existsSync(path.join(ROOT_DIR, rel.slice(1)))) {
      return rel;
    }
  }
  return "";
}

function extractPostImage(html, slug, metaMap, title) {
  // 1. Featured banner <figure class="blog-featured-banner">...<img ...>
  const bannerMatch = html.match(/<figure[^>]*class=["'][^"']*blog-featured-banner[^"']*["'][^>]*>[\s\S]*?<img\b[^>]*>/i);
  if (bannerMatch) {
    const imgTag = bannerMatch[0].match(/<img\b[^>]*>/i);
    if (imgTag) {
      const attrs = parseAttributes(imgTag[0]);
      if (attrs.src) {
        return {
          image: normalizeImagePath(attrs.src),
          imageAlt: attrs.alt || title
        };
      }
    }
  }

  // 2. Explicit <meta name="blog-image"> or <meta property="og:image"> (unless generic logo.png when slug image exists)
  const metaImg = normalizeImagePath(metaMap["blog-image"] || metaMap["og:image"] || "");
  if (metaImg && !metaImg.endsWith("/images/logo.png")) {
    return { image: metaImg, imageAlt: title };
  }

  // 3. Auto-matched /images/<slug>.(webp|jpg|jpeg|png)
  const slugImg = findLocalSlugImage(slug);
  if (slugImg) {
    return { image: slugImg, imageAlt: title };
  }

  // 4. First non-logo image inside <article>
  const articleMatch = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i);
  if (articleMatch) {
    const imgRe = /<img\b[^>]*>/gi;
    let m;
    while ((m = imgRe.exec(articleMatch[1])) !== null) {
      const attrs = parseAttributes(m[0]);
      const src = normalizeImagePath(attrs.src || "");
      if (src && !src.endsWith("/images/logo.png")) {
        return { image: src, imageAlt: attrs.alt || title };
      }
    }
  }

  // 5. Fallback to og:image or brand logo
  return {
    image: metaImg || "/images/logo.png",
    imageAlt: title
  };
}

function estimateReadTime(html) {
  const articleMatch = html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i);
  const body = articleMatch ? articleMatch[1] : html;
  const text = decodeHtml(body.replace(/<[^>]+>/g, " "));
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(3, Math.round(words / 220));
  return `${mins} min read`;
}

function extractMeta(html, slug, fallbackTitle) {
  const metaMap = getMetaMap(html);

  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const rawTitle = titleMatch
    ? decodeHtml(titleMatch[1].replace(/\s+/g, " ").trim())
    : h1Match
      ? decodeHtml(h1Match[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim())
      : fallbackTitle;

  const cleanTitle = rawTitle.replace(/\s*\|\s*.*Abhishek Jain.*$/i, "").trim() || fallbackTitle;
  const description =
    metaMap["description"] ||
    "Practical guide on SEO, local search, technical indexing, and AI search (AEO/GEO).";
  const category = (metaMap["blog-category"] || "blog-seo").toLowerCase();
  const badge = metaMap["blog-badge"] || "SEO Guide";
  const date = metaMap["blog-date"] || "";
  const readTime = metaMap["blog-read-time"] || estimateReadTime(html);
  const { image, imageAlt } = extractPostImage(html, slug, metaMap, cleanTitle);

  const parsedDate = Date.parse(date);
  const sortTs = Number.isNaN(parsedDate) ? 0 : parsedDate;

  return { title: cleanTitle, description, category, badge, date, readTime, image, imageAlt, sortTs };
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

function generateBlogHub(htmlFiles) {
  const posts = htmlFiles
    .filter((f) => f.startsWith("blog/") && !path.basename(f).startsWith("_"))
    .map((relFile) => {
      const slug = path.basename(relFile, ".html");
      const fullPath = path.join(ROOT_DIR, relFile);
      const html = fs.readFileSync(fullPath, "utf8");
      const fallback = slug
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
      const meta = extractMeta(html, slug, fallback);
      const fullImgUrl = meta.image.startsWith("http")
        ? meta.image
        : `${SITE_URL}${meta.image.startsWith("/") ? "" : "/"}${meta.image}`;
      return {
        slug,
        route: `/blog/${slug}`,
        url: `${SITE_URL}/blog/${slug}`,
        fullImgUrl,
        ...meta
      };
    })
    .sort((a, b) => b.sortTs - a.sortTs || a.title.localeCompare(b.title));

  const showFilterBar = posts.length >= 3;
  const filterBarHtml = showFilterBar
    ? `        <div class="filter-bar" role="tablist" aria-label="Filter Blog Articles">
          <button type="button" class="filter-btn active" data-filter="all">All Articles (${posts.length})</button>
          <button type="button" class="filter-btn" data-filter="local-seo">Local SEO</button>
          <button type="button" class="filter-btn" data-filter="blog-seo">SEO Strategy</button>
          <button type="button" class="filter-btn" data-filter="ai-search">AEO &amp; GEO</button>
        </div>\n\n`
    : "";

  const cardsHtml =
    posts.length > 0
      ? posts
          .map((p) => {
            const metaLine = [p.date, p.readTime].filter(Boolean).join(" · ");
            const metaBlock = metaLine ? `\n            <div class="card-meta">${escapeHtml(metaLine)}</div>` : "";
            return `        <article class="card blog-card" data-category="${escapeAttr(p.category)}">
          <a href="${escapeAttr(p.route)}" class="blog-card-media" aria-label="${escapeAttr(p.title)}">
            <img src="${escapeAttr(p.image)}" alt="${escapeAttr(p.imageAlt)}" loading="lazy" />
          </a>
          <div class="blog-card-body">
            <div class="card-num">${escapeHtml(p.badge.toUpperCase())}</div>
            <h3><a href="${escapeAttr(p.route)}">${escapeHtml(p.title)}</a></h3>${metaBlock}
            <p>${escapeHtml(p.description)}</p>
            <a href="${escapeAttr(p.route)}" class="card-link">Read Article &rarr;</a>
          </div>
        </article>`;
          })
          .join("\n\n")
      : `        <article class="card" data-category="blog-seo">
          <div class="card-num">AUTO-SYNC READY</div>
          <h3>Add Any Article Inside /blog/</h3>
          <p>Drop a new HTML blog post into the blog/ folder and commit to main to publish it automatically.</p>
          <a href="/contact" class="card-link">Request Free Audit &rarr;</a>
        </article>`;

  const blogGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        alternateName: ["Abhishek Jain", "Abhishek Jain SEO Consultant"],
        url: `${SITE_URL}/`,
        inLanguage: "en-IN",
        publisher: { "@id": `${SITE_URL}/#business` }
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Abhishek Jain",
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/images/logo.png`,
        jobTitle: "Freelance SEO & AI Search (AEO/GEO) Consultant",
        sameAs: ["https://www.linkedin.com/in/abhishek-jain-seo/"]
      },
      {
        "@type": "Blog",
        "@id": `${SITE_URL}/blog#blog`,
        name: `${SITE_NAME} Blog`,
        description: "Practical SEO, Local Search, Technical Indexing, and AI Search (AEO/GEO) guides by Delhi SEO consultant Abhishek Jain.",
        url: `${SITE_URL}/blog`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en-IN",
        blogPost: posts.map((p) => ({
          "@type": "BlogPosting",
          headline: p.title,
          description: p.description,
          url: p.url,
          image: p.fullImgUrl,
          author: { "@id": `${SITE_URL}/#person` }
        }))
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` }
        ]
      }
    ]
  };

  const blogHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta name="google-site-verification" content="${GSC_TOKEN}" />
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SEO Blog &amp; Local Search Guides | Abhishek Jain SEO</title>
  <meta name="description" content="Practical SEO, Local Search, Technical Indexing, and AI Search (AEO/GEO) guides by Delhi SEO consultant Abhishek Jain." />
  <link rel="canonical" href="${SITE_URL}/blog" />
  <meta property="og:site_name" content="${SITE_NAME}" />
  <meta property="og:title" content="SEO Blog &amp; Local Search Guides | Abhishek Jain SEO" />
  <meta property="og:description" content="Practical SEO, Local Search, Technical Indexing, and AI Search (AEO/GEO) guides by Delhi SEO consultant Abhishek Jain." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${SITE_URL}/blog" />
  <meta property="og:image" content="${SITE_URL}/images/logo.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="SEO Blog &amp; Local Search Guides | Abhishek Jain SEO" />
  <meta name="twitter:description" content="Practical SEO, Local Search, Technical Indexing, and AI Search (AEO/GEO) guides by Delhi SEO consultant Abhishek Jain." />
  <meta name="twitter:image" content="${SITE_URL}/images/logo.png" />
  <meta name="application-name" content="Abhishek Jain SEO" />
  <meta name="apple-mobile-web-app-title" content="Abhishek Jain SEO" />
  <link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="icon" type="image/png" href="/images/favicon.png" sizes="96x96" />
  <link rel="apple-touch-icon" href="/images/apple-touch-icon.png" sizes="180x180" />
  <link rel="stylesheet" href="/assets/style.css" />
  <script type="application/ld+json">${JSON.stringify(blogGraph, null, 2)}</script>
</head>
<body>
  <div id="shared-header"></div>

  <main>
    <section class="page-hero">
      <div class="container">
        <div class="breadcrumb"><a href="/">Home</a> <span>/</span> <span>Blog</span></div>
        <div class="pill-dark"><span class="pill-dot"></span>SEO Blog &amp; Growth Guides</div>
        <h1>Practical Guides on SEO, Local Search &amp; AI Overviews</h1>
        <p>
          Clear, experience-backed guides automatically synced from every published article in the blog library.
        </p>
      </div>
    </section>

    <section>
      <div class="container">
${filterBarHtml}        <div class="grid-3">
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

# 301 Redirect legacy /services URLs to canonical /service URLs
RewriteRule ^services/?$ /service [L,R=301,NC]
RewriteRule ^services/([a-zA-Z0-9_-]+)/?$ /service/$1 [L,R=301,NC]

# Serve /service, /blog, and /proof hubs cleanly before directory matching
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

const allHtml = walkHtmlFiles(ROOT_DIR);
const routes = generateSitemap(allHtml);
const posts = generateBlogHub(allHtml);
generateHtaccess();

console.log(`Synced ${routes.length} routes into sitemap.xml`);
console.log(`Synced ${posts.length} blog posts into blog.html`);
console.log("Generated .htaccess");
