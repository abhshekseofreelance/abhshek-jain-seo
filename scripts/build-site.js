const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DOMAIN = 'https://abhishek-jain-seo.vercel.app';
const EXCLUDED_DIRS = new Set(['node_modules', '.git', '.vercel', 'scripts', 'assets', 'images']);

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!EXCLUDED_DIRS.has(entry.name)) walkHtml(full, list);
    } else if (entry.isFile() && entry.name.endsWith('.html') && !entry.name.startsWith('_')) {
      list.push(path.relative(ROOT, full).replace(/\\/g, '/'));
    }
  }
  return list;
}

const files = walkHtml(ROOT).sort();
const routes = files.map((f) => (f === 'index.html' ? '/' : '/' + f.slice(0, -5)));
const lastmod = new Date().toISOString().slice(0, 10);

function getPriority(r) {
  if (r === '/') return '1.0';
  if (['/services', '/industries', '/case-studies', '/locations', '/white-label-seo', '/free-seo-audit'].includes(r)) return '0.9';
  if (r.startsWith('/services/') || r.startsWith('/blog')) return '0.85';
  if (r.startsWith('/industries/') || r.startsWith('/case-studies/') || r.startsWith('/locations/')) return '0.8';
  return '0.7';
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((r) => `  <url><loc>${DOMAIN}${r}</loc><lastmod>${lastmod}</lastmod><priority>${getPriority(r)}</priority></url>`),
  '</urlset>',
  ''
].join('\n');

fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml, 'utf8');
console.log(`Built sitemap.xml with ${routes.length} routes.`);
