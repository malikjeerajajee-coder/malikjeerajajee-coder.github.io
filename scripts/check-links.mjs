import fs from 'node:fs';
import path from 'node:path';

const dist = 'dist';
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
walk(dist);
console.log('pages:', pages.size);

const broken = new Map();
const walkHtml = (d) => {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const fp = path.join(d, f.name);
    if (f.isDirectory()) walkHtml(fp);
    else if (f.name.endsWith('.html')) {
      const html = fs.readFileSync(fp, 'utf8');
      const page = '/' + path.relative(dist, path.dirname(fp)).split(path.sep).join('/') + '/';
      for (const m of html.matchAll(/(?:href|src|action)=(?:"|')?(\/[^"'#?\s>]*)/g)) {
        let u = m[1];
        if (u.startsWith('/_astro') || u.startsWith('/cdn')) continue;
        if (/\.(css|js|mjs|png|jpg|jpeg|svg|ico|webp|gif|pdf|xml|txt|json|woff2?|mp4|zip)$/.test(u)) continue;
        if (!u.endsWith('/') && !u.includes('.')) u += '/';
        if (!pages.has(u)) {
          if (!broken.has(u)) broken.set(u, new Set());
          broken.get(u).add(page);
        }
      }
    }
  }
};
walkHtml(dist);
const arr = [...broken].sort((a, b) => b[1].size - a[1].size);
console.log('broken targets:', arr.length);
for (const [u, s] of arr) console.log(String(s.size).padStart(4), u, ' e.g.', [...s][0]);

// Check asset references exist
const missingAssets = new Map();
const walkAssets = (d) => {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const fp = path.join(d, f.name);
    if (f.isDirectory()) walkAssets(fp);
    else if (f.name.endsWith('.html')) {
      const html = fs.readFileSync(fp, 'utf8');
      for (const m of html.matchAll(/(?:href|src)=(?:"|')?(\/[^"'#?\s>]*\.(?:css|js|png|jpg|jpeg|svg|ico|webp|gif|pdf|woff2?))(?:"|'|\s|>)/g)) {
        if (!fs.existsSync(path.join(dist, m[1]))) {
          missingAssets.set(m[1], (missingAssets.get(m[1]) || 0) + 1);
        }
      }
    }
  }
};
walkAssets(dist);
console.log('missing assets:', missingAssets.size);
for (const [u, n] of missingAssets) console.log(n, u);
