import type { SeoEntry, TextbookBook } from './types';

/**
 * Central SEO ownership map.
 *
 * Hub entries are authored manually below.
 * Book entries are derived from book data via `bookToSeoEntry()`.
 * Uniqueness is enforced by `validation.ts` at build time.
 */
export const HUB_SEO_ENTRIES: SeoEntry[] = [
  {
    url: '/textbooks/',
    primaryKeyword: 'pakistan board textbooks',
    secondaryKeywords: [
      'matric textbooks pakistan',
      'intermediate books pdf',
      '9th 10th 11th 12th textbooks',
      'pectaa nbf stbb kptbb textbooks'
    ],
    intent: 'navigational',
    pagePurpose:
      'Master hub routing students to their provincial or federal textbook authority.',
    verificationStatus: 'verified',
    publishStatus: 'published'
  },

  // Board hubs — add ONE per board only when it has ≥1 verified book.
  {
    url: '/textbooks/punjab/',
    primaryKeyword: 'punjab board textbooks',
    secondaryKeywords: [
      'pectaa textbooks',
      'pctb books class 9 10 11 12',
      'punjab curriculum textbooks 2026-27'
    ],
    intent: 'navigational',
    pagePurpose: 'Punjab board hub listing all verified PECTAA Class 9–12 books.',
    verificationStatus: 'verified',
    publishStatus: 'published' // flip to 'draft' if you need to hide
  }

  // 'federal', 'sindh', 'kpk', 'balochistan', 'ajk' — add when their first
  // verified book lands. Until then, no board page is generated.
];

export function bookToSeoEntry(book: TextbookBook): SeoEntry {
  return {
    url: `/textbooks/${book.boardSlug}/${book.slug}/`,
    primaryKeyword: book.seo.primaryKeyword,
    secondaryKeywords: book.seo.secondaryKeywords,
    intent: book.seo.intent,
    pagePurpose: `Book page — ${book.title} (${book.edition}), ${book.publisher}.`,
    verificationStatus: book.status === 'verified' ? 'verified' : 'pending',
    publishStatus: book.status === 'verified' ? 'published' : 'draft'
  };
}