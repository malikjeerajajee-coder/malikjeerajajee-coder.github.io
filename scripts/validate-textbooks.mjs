#!/usr/bin/env node
/**
 * Standalone validation — no Astro build required.
 * Usage: node --experimental-strip-types scripts/validate-textbooks.mjs
 *   or (recommended): npx tsx scripts/validate-textbooks.mjs
 */
import { ALL_BOOKS } from '../src/data/textbooks/registry.ts';
import { validateBooks } from '../src/data/textbooks/validation.ts';
import { HUB_SEO_ENTRIES, bookToSeoEntry } from '../src/data/textbooks/seo-map.ts';

const issues = validateBooks(ALL_BOOKS);
const errors = issues.filter((i) => i.severity === 'error');

const verified = ALL_BOOKS.filter((b) => b.status === 'verified');
const drafts = ALL_BOOKS.length - verified.length;

console.log(`\n📚 Textbook validation`);
console.log(`   Total book files: ${ALL_BOOKS.length}`);
console.log(`   Verified:         ${verified.length}`);
console.log(`   Drafts:           ${drafts}`);
console.log(`   SEO entries:      ${HUB_SEO_ENTRIES.length + verified.length} (${HUB_SEO_ENTRIES.length} hubs + ${verified.length} books)\n`);

if (issues.length === 0) {
  console.log('✅ No issues.\n');
} else {
  for (const i of issues) {
    console.log(`   [${i.severity.toUpperCase()}] ${i.scope} — ${i.message}`);
  }
  console.log('');
}

if (errors.length > 0) {
  console.error(`❌ ${errors.length} error(s) — build would fail.\n`);
  process.exit(1);
}
console.log('🟢 Ready to build.\n');