import type { TextbookBook, SeoEntry } from './types';
import { HUB_SEO_ENTRIES, bookToSeoEntry } from './seo-map';

const MIN_OVERVIEW_CHARS = 200;
const MIN_CHAPTERS = 1;
const MIN_CHAPTER_DESC_CHARS = 40;
const MIN_OBJECTIVES_PER_CHAPTER = 2;
const MIN_STUDY_TIPS = 4;
const MIN_FAQS = 3;

export interface ValidationIssue {
  severity: 'error' | 'warn';
  scope: string;
  message: string;
}

export function validateBooks(books: TextbookBook[]): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const verified = books.filter((b) => b.status === 'verified');

  // ── Per-book checks ────────────────────────────────────
  const slugSeen = new Set<string>();
  for (const book of verified) {
    const scope = `book:${book.boardSlug}/${book.slug}`;

    if (slugSeen.has(book.boardSlug + "/" + book.slug)) {
      issues.push({
        severity: 'error',
        scope,
        message: `Duplicate book slug "${book.slug}" across boards.`
      });
    }
    slugSeen.add(book.boardSlug + "/" + book.slug);

    if (book.overview.length < MIN_OVERVIEW_CHARS) {
      issues.push({
        severity: 'error',
        scope,
        message: `Overview ${book.overview.length} chars (min ${MIN_OVERVIEW_CHARS}).`
      });
    }

    if (book.chapters.length < MIN_CHAPTERS) {
      issues.push({
        severity: 'error',
        scope,
        message: `${book.chapters.length} chapters (min ${MIN_CHAPTERS}).`
      });
    }

    for (const ch of book.chapters) {
      if (ch.description.length < MIN_CHAPTER_DESC_CHARS) {
        issues.push({
          severity: 'error',
          scope,
          message: `Chapter ${ch.number} description too short.`
        });
      }
      if (ch.learningObjectives.length < MIN_OBJECTIVES_PER_CHAPTER) {
        issues.push({
          severity: 'error',
          scope,
          message: `Chapter ${ch.number} has <${MIN_OBJECTIVES_PER_CHAPTER} objectives.`
        });
      }
    }

    if (book.studyGuidance.length < MIN_STUDY_TIPS) {
      issues.push({
        severity: 'error',
        scope,
        message: `${book.studyGuidance.length} study tips (min ${MIN_STUDY_TIPS}).`
      });
    }

    if (!book.sources.length) {
      issues.push({ severity: 'error', scope, message: 'No verified sources.' });
    }
    for (const src of book.sources) {
      if (!src.url || !src.verifiedOn) {
        issues.push({
          severity: 'error',
          scope,
          message: `Source "${src.label}" missing url or verifiedOn.`
        });
      }
    }

    if (book.faqs.length < MIN_FAQS) {
      issues.push({
        severity: 'error',
        scope,
        message: `${book.faqs.length} FAQs (min ${MIN_FAQS}).`
      });
    }

    if (!book.author?.name || !book.publishedDate || !book.updatedDate) {
      issues.push({ severity: 'error', scope, message: 'Missing author or dates.' });
    }

    if (book.seo.title.length > 65) {
      issues.push({
        severity: 'warn',
        scope,
        message: `SEO title ${book.seo.title.length} chars (target ≤60).`
      });
    }
    if (book.seo.description.length > 165) {
      issues.push({
        severity: 'warn',
        scope,
        message: `SEO description ${book.seo.description.length} chars (target ≤160).`
      });
    }
  }

  // ── SEO uniqueness ─────────────────────────────────────
  const entries: SeoEntry[] = [
    ...HUB_SEO_ENTRIES,
    ...verified.map(bookToSeoEntry)
  ];

  const primarySeen = new Map<string, string>();
  const secondarySeen = new Map<string, string>();

  for (const entry of entries) {
    if (entry.publishStatus !== 'published') continue;

    const pk = entry.primaryKeyword.toLowerCase().trim();
    if (primarySeen.has(pk)) {
      issues.push({
        severity: 'error',
        scope: `seo:${entry.url}`,
        message: `Duplicate primary keyword "${pk}" (also ${primarySeen.get(pk)}).`
      });
    } else {
      primarySeen.set(pk, entry.url);
    }

    for (const sk of entry.secondaryKeywords) {
      const k = sk.toLowerCase().trim();
      if (primarySeen.has(k) && primarySeen.get(k) !== entry.url) {
        issues.push({
          severity: 'error',
          scope: `seo:${entry.url}`,
          message: `Secondary "${k}" collides with primary on ${primarySeen.get(k)}.`
        });
      }
      if (secondarySeen.has(k) && secondarySeen.get(k) !== entry.url) {
        issues.push({
          severity: 'warn',
          scope: `seo:${entry.url}`,
          message: `Secondary "${k}" shared with ${secondarySeen.get(k)}.`
        });
      } else {
        secondarySeen.set(k, entry.url);
      }
    }
  }

  return issues;
}

export function assertValidBooks(books: TextbookBook[]): void {
  const issues = validateBooks(books);
  const errors = issues.filter((i) => i.severity === 'error');

  if (issues.length) {
    // eslint-disable-next-line no-console
    console.log(
      `[textbooks] ${errors.length} error(s), ${issues.length - errors.length} warning(s)`
    );
    for (const i of issues) {
      // eslint-disable-next-line no-console
      console.log(`[${i.severity.toUpperCase()}] ${i.scope} — ${i.message}`);
    }
  }

  if (errors.length) {
    throw new Error(
      `Textbook validation failed (${errors.length} error(s)). Fix before build.`
    );
  }
}