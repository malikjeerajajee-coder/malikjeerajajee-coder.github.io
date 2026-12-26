import fs from 'node:fs';
import { isGone } from '../functions/_gone.js';

let pass = 0, fail = 0;
function check(label, cond) {
  if (cond) { pass++; }
  else { fail++; console.error('FAIL:', label); }
}

// Old URLs must be 410.
const oldUrls = [
  '/board/punjab/lahore/class-10/physics/',
  '/board/punjab/class-9/',
  '/class/10/physics/',
  '/results/rawalpindi/class-11/',
  '/results/abbottabad/10/',
  '/gazettes/gazette-lahore-10-annual-2024/',
  '/gazettes/11th-class-2026/',
  '/textbook/punjab-11-physics/',
  '/past-papers/islamiat-9-federal-2026',
  '/board',
  '/gazettes',
  '/textbook',
];
for (const u of oldUrls) check(`old url 410: ${u}`, isGone(u) === true);

// /books and /boards hubs must NOT be 410 (they are 301 via _redirects).
for (const u of ['/books', '/books/', '/boards', '/boards/']) {
  check(`hub not 410 (301 instead): ${u}`, isGone(u) === false);
}

// Every sitemap URL must pass through (not 410).
const xml = fs.readFileSync('dist/sitemap-0.xml', 'utf8');
let n = 0;
for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const p = new URL(m[1]).pathname;
  check(`sitemap not 410: ${p}`, isGone(p) === false);
  n++;
}
console.log(`checked ${n} sitemap URLs`);

// Random missing path must be normal 404 (not 410).
check('random missing path not 410', isGone('/this-path-does-not-exist-xyz/') === false);

// Current board pages must not be 410.
for (const u of ['/boards/ajk-board/', '/boards/punjab-board/', '/boards/fbise/']) {
  check(`current board page not 410: ${u}`, isGone(u) === false);
}

// Current textbooks and past-papers must not be 410.
for (const u of ['/textbooks/', '/past-papers/', '/past-papers/federal/fbise/class-9-arabic/', '/past-papers/punjab/']) {
  check(`current page not 410: ${u}`, isGone(u) === false);
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);