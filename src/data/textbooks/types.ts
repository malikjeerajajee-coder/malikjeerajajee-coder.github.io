/**
 * TypeScript contracts for the TaleemMarkaz textbook library.
 * Additive — does not replace existing exports in `./index.ts`.
 */

export type BoardSlug =
  | 'punjab'
  | 'federal'
  | 'sindh'
  | 'kpk'
  | 'balochistan'
  | 'ajk';

export type GradeNumber = 9 | 10 | 11 | 12;
export type Medium = 'english' | 'urdu' | 'sindhi';
export type BookStatus = 'verified' | 'draft' | 'archived';

export type SeoIntent =
  | 'informational'
  | 'navigational'
  | 'commercial'
  | 'transactional';

/** Mirrors the existing TEXTBOOK_BOARDS shape. */
export interface TextbookBoard {
  slug: BoardSlug;
  name: string;
  shortName: string;
  authorityName: string;
  authorityAcronym: string;
  regions: string;
  headquarters: string;
  highlightBadge: string;
  description: string;
  freshUpdates2026: string[];
  ebooksPortalUrl: string;
}

/** Mirrors the existing TEXTBOOK_GRADES shape. */
export interface TextbookGrade {
  number: GradeNumber;
  title: string;
  level: 'Matric' | 'Intermediate';
}

export interface TextbookSubject {
  slug: string;
  name: string;
  nameUrdu?: string;
  category: 'science' | 'commerce' | 'humanities' | 'language' | 'compulsory';
}

export interface BookChapter {
  number: number;
  title: string;
  titleUrdu?: string;
  /** 2–4 original sentences. Not copied from the textbook. */
  description: string;
  /** 3–6 outcomes; must be actionable verbs. */
  learningObjectives: string[];
  estimatedHours?: number;
  /** Optional chapter-wise PDF link. */
  chapterPdfUrl?: string;
}

export interface BookSource {
  label: string;
  url: string;
  /** ISO date the URL was last checked. Required for `status: 'verified'`. */
  verifiedOn: string;
}

export interface BookFAQ {
  question: string;
  answer: string;
}

export interface BookAuthor {
  name: string;
  role: string;
  qualifications: string;
  initials: string;
  profileUrl: string;
}

export interface BookSeo {
  /** 50–60 chars recommended. */
  title: string;
  /** 140–160 chars recommended. */
  description: string;
  /** Must be unique across ALL published pages (validated). */
  primaryKeyword: string;
  secondaryKeywords: string[];
  intent: SeoIntent;
}

export interface TextbookBook {
  // Identity
  slug: string;                  // unique across ALL boards, e.g. 'class-9-physics'
  boardSlug: BoardSlug;
  gradeNumber: GradeNumber;
  subjectSlug: string;

  // Metadata
  title: string;
  edition: string;               // '2026–27 (revised)'
  medium: Medium;
  publisher: string;
  publishYear: string;

  // Content (required when status === 'verified')
  overview: string;              // ≥200 chars, original
  chapters: BookChapter[];
  studyGuidance: string[];       // ≥4 subject-specific tips
  sources: BookSource[];         // ≥1
  pdfUrl?: string;               // optional — only if verified
  faqs: BookFAQ[];               // ≥3, book-specific

  // Relations
  relatedBooks?: string[];       // slugs of other TextbookBook entries
  relatedResources?: { label: string; url: string }[];

  // Governance
  status: BookStatus;
  verificationNotes?: string;

  seo: BookSeo;

  // Lifecycle
  author: BookAuthor;
  reviewer?: string;
  publishedDate: string;         // YYYY-MM-DD
  updatedDate: string;           // YYYY-MM-DD
}

export interface SeoEntry {
  url: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intent: SeoIntent;
  pagePurpose: string;
  verificationStatus: 'verified' | 'pending' | 'unverified';
  publishStatus: 'published' | 'draft' | 'blocked';
}