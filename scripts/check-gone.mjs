import fs from 'node:fs';
import path from 'node:path';
import { isGone } from '../functions/_gone.js';

const dist = 'dist';
const failures = [];

// Built pages (index.html directories)
const pages = new Set();
const walk = (d) => {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const fp = path.join(d, f.name);
    if (f.isDirectory()) walk(fp);
    else if (f.name === 'index.html') {
      let rel = path.relative(dist, path.dirname(fp)).split(path.sep).join('/');
      let r = rel === '' || rel === '.' ? '/' : '/' + rel + '/';
      r = r.replace(/^\/\.\//, '/');
      pages.add(r);
    }
  }
};
try { walk(dist); } catch {}

for (const p of pages) {
  if (isGone(p)) failures.push(`BUILT PAGE MATCHES 410: ${p}`);
}

// Sitemap paths
let sitemapXml = '';
try { sitemapXml = fs.readFileSync(path.join(dist, 'sitemap-0.xml'), 'utf8'); } catch {}
for (const m of sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  let pathname = '/';
  try { pathname = new URL(m[1]).pathname; } catch {}
  if (isGone(pathname)) failures.push(`SITEMAP URL MATCHES 410: ${m[1]}`);
}

if (failures.length) {
  console.error('check-gone FAILED:');
  for (const f of failures) console.error('  ' + f);
  process.exit(1);
}
console.log(`check-gone OK: ${pages.size} built pages + sitemap checked, 0 matches.`);