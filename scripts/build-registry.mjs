import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = 'src/data/textbooks';
const booksDir = join(root, 'books');

const boards = readdirSync(booksDir, { withFileTypes: true })
  .filter(d => d.isDirectory()).map(d => d.name).sort();

const imports = [];
const entries = [];
const skipped = [];

for (const board of boards) {
  const dir = join(booksDir, board);
  const files = readdirSync(dir).filter(f => f.endsWith('.ts') && !f.startsWith('_')).sort();
  for (const file of files) {
    const content = readFileSync(join(dir, file), 'utf8');
    const m = content.match(/^export const (\w+)\s*:\s*TextbookBook\b/m);
    if (!m) { skipped.push(`${board}/${file}`); continue; }
    imports.push(`import { ${m[1]} } from './books/${board}/${file.replace(/\.ts$/, '')}';`);
    entries.push(`  ${m[1]},`);
  }
}

const out = `import type { TextbookBook } from './types';
${imports.join('\n')}

export const ALL_BOOKS: TextbookBook[] = [
${entries.join('\n')}
];

export const VERIFIED_BOOKS: TextbookBook[] = ALL_BOOKS.filter(
  (b) => b.status === 'verified'
);

export function getVerifiedBooksForBoard(boardSlug: string): TextbookBook[] {
  return VERIFIED_BOOKS.filter((b) => b.boardSlug === boardSlug);
}

export function getVerifiedBook(boardSlug: string, bookSlug: string): TextbookBook | undefined {
  return VERIFIED_BOOKS.find(
    (b) => b.boardSlug === boardSlug && b.slug === bookSlug
  );
}
`;

writeFileSync(join(root, 'registry.ts'), out);
console.log(`✓ ${imports.length} imports, ${entries.length} entries written to registry.ts`);
if (skipped.length) console.log(`⚠ skipped (no TextbookBook export):\n  ${skipped.join('\n  ')}`);
