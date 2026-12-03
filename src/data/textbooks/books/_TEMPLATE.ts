/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  TALEEMARKAZ — BOOK DATA TEMPLATE (master reference, do not edit values)
 * ═══════════════════════════════════════════════════════════════════════════
 *
 *  Purpose: A fully-typed, compiling example of a book file. Every other
 *  book file should be a filled-in copy of this shape.
 *
 *  WORKFLOW
 *  ────────
 *    1. Copy this file to `books/<boardSlug>/<slug>.ts`
 *    2. Replace every 'TBD_…' placeholder with real content
 *    3. Remove every `TODO` comment after resolving it
 *    4. Set `status: 'verified'` only after all TBDs are gone
 *    5. Add the import to `registry.ts` → ALL_BOOKS array
 *    6. Run `npm run build` — validation gates run automatically
 *
 *  DO NOT change field names or types. They are consumed by:
 *    - src/pages/textbooks/[board]/[book].astro
 *    - src/data/textbooks/validation.ts
 *
 *  BUILD-TIME GATES (status: 'verified' must pass ALL)
 *  ────────────────────────────────────────────────────
 *    ✓ overview                  ≥ 200 characters
 *    ✓ chapters                  ≥ 6, each with:
 *                                  description ≥ 40 characters
 *                                  learningObjectives ≥ 2 items
 *    ✓ studyGuidance             ≥ 4 items
 *    ✓ sources                   ≥ 1 item, each with url + verifiedOn
 *    ✓ faqs                      ≥ 3 items
 *    ✓ seo.primaryKeyword        unique across ALL published books
 *    ✓ slug                      unique across ALL boards
 *
 *  CONTENT RULES
 *  ─────────────
 *    ✗ Never copy paragraphs from the textbook PDF
 *    ✓ Write overview + chapter descriptions in your own words
 *    ✓ Match chapter titles exactly to the official PDF table of contents
 *    ✗ Never invent a fact, chapter, or source URL. If unsure: leave blank,
 *      add a TODO comment, keep status: 'draft'
 *    ✓ verifiedOn = ISO date (YYYY-MM-DD) you last checked the URL
 * ═══════════════════════════════════════════════════════════════════════════
 */

import type { TextbookBook } from '../../types';

export const _templateBook: TextbookBook = {
  // ─── IDENTITY ────────────────────────────────────────────────────────────
  /** URL segment, globally unique, lowercase-hyphenated.
   *  Pattern: 'class-<N>-<subject>'
   *  Examples: 'class-9-physics', 'class-10-chemistry', 'class-11-biology' */
  slug: 'tbd-slug',

  /** One of: 'punjab' | 'federal' | 'sindh' | 'kpk' | 'balochistan' | 'ajk' */
  boardSlug: 'punjab',

  /** 9 | 10 | 11 | 12 */
  gradeNumber: 9,

  /** Canonical subject slug. MUST be one of:
   *  physics | chemistry | biology | mathematics | computer-science |
   *  english | urdu | islamic-studies | pakistan-studies |
   *  tarjuma-tul-quran | general-science | general-mathematics */
  subjectSlug: 'physics',

  // ─── METADATA ────────────────────────────────────────────────────────────
  /** Display title. Format: '<Subject> — Class <N>' */
  title: 'TBD_Title — Class 9',

  /** Edition string as printed on cover, e.g. '2026–27 (revised)' */
  edition: 'TBD_edition',

  /** 'english' | 'urdu' | 'sindhi' */
  medium: 'english',

  /** Full publisher name, e.g. 'PECTAA (formerly PCTB)' */
  publisher: 'TBD_publisher',

  /** Four-digit print year */
  publishYear: '2026',

  // ─── CONTENT ─────────────────────────────────────────────────────────────
  /** 4–6 original paragraphs, ~600–1200 chars total. Separated by TWO
   *  newlines (blank line between paragraphs). This is the main SEO body.
   *  Write fresh — cover: what the book teaches, who it's for, what changed
   *  in this edition, what makes it distinctive. */
  overview: 'TBD_overview',

  /** Chapter list from the official PDF, in order. Minimum 6 chapters. */
  chapters: [
    {
      /** Chapter number as printed (1, 2, 3, …) */
      number: 1,
      /** Chapter title EXACTLY as printed in the PDF */
      title: 'TBD_Chapter_Title',
      /** Urdu title if published. Omit or set undefined. */
      titleUrdu: undefined,
      /** 2–4 original sentences (≥ 40 chars). What does it teach? */
      description: 'TBD_chapter_description',
      /** 3–6 bullet outcomes. Start each with an action verb:
       *  'Define', 'Explain', 'Calculate', 'Differentiate', 'Apply'. */
      learningObjectives: [
        'TBD_objective_1',
        'TBD_objective_2',
        'TBD_objective_3'
      ],
      /** Optional: estimated study hours. Omit if unknown. */
      estimatedHours: undefined
    }
    // ← repeat the block above for each chapter (total ≥ 6)
  ],

  /** ≥ 4 items. Subject-specific study tips, not generic advice.
   *  Bad:  'Study regularly.'
   *  Good: 'Practice unit-conversion problems daily — short questions
   *         often test the prefix-to-power mapping.' */
  studyGuidance: [
    'TBD_study_tip_1',
    'TBD_study_tip_2',
    'TBD_study_tip_3',
    'TBD_study_tip_4'
  ],

  /** ≥ 1 official source. Every URL must resolve. */
  sources: [
    {
      label: 'TBD_source_label',
      url: 'https://tbd-source.example/',
      verifiedOn: '2026-11-29'
    }
  ],

  /** Direct PDF URL if stable & official. Otherwise undefined. */
  pdfUrl: undefined,

  /** ≥ 3 items. Book-specific — about THIS exact book + edition.
   *  Do NOT repeat generic FAQ from the textbooks hub. */
  faqs: [
    { question: 'TBD_question_1', answer: 'TBD_answer_1' },
    { question: 'TBD_question_2', answer: 'TBD_answer_2' },
    { question: 'TBD_question_3', answer: 'TBD_answer_3' }
  ],

  // ─── RELATIONS (optional) ────────────────────────────────────────────────
  /** Slugs of other verified books that pair well with this one. */
  relatedBooks: undefined,

  /** External study resources (pairing scheme, past papers, etc.). */
  relatedResources: undefined,

  // ─── GOVERNANCE ──────────────────────────────────────────────────────────
  /** 'draft' → hidden. 'verified' → published. 'archived' → hidden. */
  status: 'draft',

  /** Free-form note: what's still unverified? */
  verificationNotes: 'Template — fill every TBD_ before flipping to verified.',

  // ─── SEO ─────────────────────────────────────────────────────────────────
  seo: {
    /** 50–60 characters. Must be unique across ALL books. */
    title: 'TBD_SEO_title',

    /** 140–160 characters. Must be unique across ALL books. */
    description: 'TBD_SEO_description',

    /** Lowercase, 3–6 words. UNIQUE across the entire site.
     *  Pattern: '<class> <subject> textbook <board>'
     *  Examples:
     *    'class 9 physics textbook punjab board'
     *    'class 10 chemistry book pectaa'
     *    'fsc part 1 biology fbise' */
    primaryKeyword: 'tbd_unique_primary_keyword',

    /** 3–5 secondary keywords — related queries, not synonyms of primary. */
    secondaryKeywords: [
      'tbd_secondary_1',
      'tbd_secondary_2',
      'tbd_secondary_3'
    ],

    /** 'informational' | 'navigational' | 'commercial' | 'transactional'.
     *  Book pages are almost always 'informational'. */
    intent: 'informational'
  },

  // ─── LIFECYCLE ───────────────────────────────────────────────────────────
  author: {
    name: 'Malik Muhammad Ahsan Jahangir',
    role: 'Lead Academic Author',
    qualifications: 'BS (Hons) Microbiology & MPhil Biotechnology',
    initials: 'MA',
    profileUrl: '/authors/'
  },

  /** Optional reviewer name. Omit if none. */
  reviewer: undefined,

  /** ISO date (YYYY-MM-DD). Use today when you write this file. */
  publishedDate: '2026-11-29',

  /** ISO date (YYYY-MM-DD). Bump whenever you change content. */
  updatedDate: '2026-11-29'
};