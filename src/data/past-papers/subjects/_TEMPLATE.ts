/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  TALEMMARKAZ — PAST PAPER SUBJECT TEMPLATE
 *  ChatGPT / AI AUTHORING CONTRACT — READ EVERY LINE BEFORE WRITING
 * ═══════════════════════════════════════════════════════════════════════════
 *
 *  Your task: fill ONE file = ONE subject + ONE board + ONE class.
 *  File path: src/data/past-papers/subjects/<region>/<board>/class-<N>-<subject>.ts
 *  Export name: <boardSlug>Class<N><SubjectSlug>  (camelCase)
 *  Example:    rawalpindiClass10English
 *
 *  ─── RULE 1: DOUBLE QUOTES ONLY ─────────────────────────────────────
 *  Every string uses "double quotes". NEVER single quotes.
 *  Reason: single-quoted strings containing apostrophes (Pakistan's,
 *  Quaid's, students') break the TypeScript parser and fail the build.
 *    BAD:  'Pakistan's history'
 *    GOOD: "Pakistan's history"
 *
 *  ─── RULE 2: NEVER REUSE TEXT ───────────────────────────────────────
 *  Every paragraph must mention the specific subject, board, class.
 *  Copy-pasting another subject's text with a find/replace will be caught
 *  by validateContentDiversity() → build fails.
 *
 *  ─── RULE 3: EXACT FIELD NAMES (do not rename) ──────────────────────
 *  gradeNumber  — NOT grade
 *  subjectSlug  — NOT subject
 *  pagePath     — full URL path, ends with /
 *  verifiedOn   — YYYY-MM-DD (use today's date)
 *
 *  ─── RULE 4: HARD GATES (build fails if any is missed) ──────────────
 *  hero.leadHtml                               ≥ 40 words
 *  quickAnswer.text                            ≥ 60 words
 *  examinationOverview.paragraphsHtml          exactly 2 items, each ≥ 60 words
 *  paperPattern.sections                       ≥ 2 items
 *  preparationGuide.strategy                   ≥ 5 items
 *  preparationGuide.mistakes                   ≥ 3 items
 *  syllabusInfo.chaptersCovered                ≥ 4 items
 *  faqs.items                                  ≥ 8 items
 *  relatedResources.links                      ≥ 3 items
 *  sources                                     ≥ 2 items
 *  papers                                      ≥ 1 item
 *  seo.title                                   EXACTLY 50–60 chars
 *  seo.description                             EXACTLY 140–160 chars
 *  seo.intent                                  one of: informational | navigational | commercial | transactional
 *  archiveStats.totalPapers                    ≥ 1
 *  archiveStats.verifiedOn                     ISO date
 *  examinationTimings.verifiedOn               ISO date
 *
 *  ─── RULE 5: NO PLACEHOLDERS IF VERIFIED ────────────────────────────
 *  If you set status: "verified", the file must contain ZERO "TBD_"
 *  strings. Any remaining "TBD_" causes a build error.
 *
 *  ─── RULE 6: AFTER WRITING, SELF-CHECK ──────────────────────────────
 *  ☐ All strings use double quotes
 *  ☐ No single quotes anywhere
 *  ☐ pagePath matches /past-papers/{region}/{boardSlug}/class-{N}-{subjectSlug}/
 *  ☐ Today's date in every verifiedOn
 *  ☐ All 15 gates above satisfied
 *  ☐ Subject + board + class mentioned in hero, quickAnswer,
 *    examinationOverview (both paragraphs), syllabusInfo.currentSyllabus,
 *    every FAQ answer, every strategy item
 *  ☐ No sentence copy-pasted from another subject's file
 *
 *  ─── RULE 7: PRODUCTION FLOW ────────────────────────────────────────
 *  1. Save this file with the real content
 *  2. Run: node scripts/build-past-paper-registry.mjs
 *  3. Run: npm run build
 *  4. Fix any [ERROR] lines, then repeat 2–3
 *
 * ═══════════════════════════════════════════════════════════════════════════
 */

import type { PastPaperSubject } from "../../types";

export const _templatePastPaperSubject: PastPaperSubject = {

  // ═══════════════════════════════════════════════════════════════════════
  //  SECTION 1 — IDENTITY
  // ═══════════════════════════════════════════════════════════════════════
  // These fields connect the file to the URL and the board metadata.

  // region: one of "punjab" | "sindh" | "kpk" | "federal" |
  //         "balochistan" | "ajk" | "gilgit-baltistan" | "private"
  region: "TBD_region",

  // boardSlug: must match the URL segment under past-papers/<region>/
  //   examples: "rawalpindi", "lahore", "fbise", "peshawar"
  boardSlug: "TBD_boardSlug",

  // boardName: full official name.
  //   GOOD: "BISE Rawalpindi"
  //   BAD:  "Rawalpindi board" (lowercase), "BISE RWP" (abbreviation)
  boardName: "TBD_boardName",

  // boardShort: short but still descriptive.
  //   GOOD: "Rawalpindi Board", "FBISE", "Peshawar Board"
  boardShort: "TBD_boardShort",

  // classNumber: 9 | 10 | 11 | 12 (numeric, not string)
  classNumber: 10,

  // className: "Class 9" | "Class 10" | "1st Year" | "2nd Year"
  className: "TBD_className",

  // classLevel: "SSC Part I" | "SSC Part II" | "HSSC Part I" | "HSSC Part II"
  classLevel: "TBD_classLevel",

  // subjectSlug: lowercase-hyphenated, must match URL segment.
  //   examples: "physics", "english", "computer-science", "pakistan-studies"
  subjectSlug: "TBD_subjectSlug",

  // subjectName: proper display form.
  //   examples: "Physics", "English", "Computer Science", "Pakistan Studies"
  subjectName: "TBD_subjectName",

  // subjectNameUrdu: optional. Only include if you're confident.
  subjectNameUrdu: undefined,

  // paperCategory: "compulsory" | "elective"
  paperCategory: "compulsory",

  // streamsApplicable: array of group names this subject applies to.
  //   For compulsory: ["Science", "Arts", "Commerce", "General"]
  //   For science elective: ["Science", "Pre-Medical", "Pre-Engineering", "ICS"]
  streamsApplicable: ["TBD_group1", "TBD_group2"],

  // examYear: 4-digit year (number, not string)
  examYear: 2026,

  // examSession: "Annual 2026", "Annual 2027", etc. — string form
  examSession: "TBD_examSession",

  // pagePath: FULL URL path — MUST end with "/"
  // MUST equal: /past-papers/{region}/{boardSlug}/class-{classNumber}-{subjectSlug}/
  pagePath: "/past-papers/TBD_region/TBD_boardSlug/class-10-TBD_subjectSlug/",

  // ═══════════════════════════════════════════════════════════════════════
  //  SECTION 2 — METADATA
  // ═══════════════════════════════════════════════════════════════════════

  // YYYY-MM-DD. Use today.
  publishedDate: "2026-12-06",
  modifiedDate: "2026-12-06",

  // Human-readable dates.
  // GOOD: "6 December 2026", "6 Dec 2026"
  displayDate: "TBD_displayDate",
  authorDisplayDate: "TBD_authorDisplayDate",

  // ═══════════════════════════════════════════════════════════════════════
  //  SECTION 3 — HERO
  // ═══════════════════════════════════════════════════════════════════════

  hero: {
    // Format: "<Board> • Class <N> <Subject> • <Session>"
    // Example: "BISE Rawalpindi • Class 10 English • Annual 2026"
    badge: "TBD_heroBadge",

    // H1 main title — 8–12 words.
    // GOOD: "BISE Rawalpindi Class 10 English Past Papers"
    h1Title: "TBD_h1Title",

    // Blue-highlighted subtitle — 2–5 words.
    // GOOD: "Annual 2026 • Verified PDFs"
    h1Highlight: "TBD_h1Highlight",

    // 40+ WORDS. MUST mention: subject, board, class, session.
    // BAD (too short, no specifics):
    //   "Download the papers for free."
    // GOOD (specific, 40+ words, mentions all four):
    //   "Download verified BISE Rawalpindi Class 10 English past papers
    //    for 2026 and previous years. All papers are sourced from the
    //    official BISE Rawalpindi portal, cover the current PECTAA syllabus,
    //    and include solved versions where available. The English paper
    //    tests prose, poetry, grammar, and composition across 75 marks in
    //    a 2-hour 10-minute session."
    leadHtml: "TBD_40_plus_words_mentioning_subject_board_class_session",

    // 2 buttons. href can be "#papers", "#paper-pattern", etc.
    actions: [
      { label: "TBD_action_1", href: "#papers" },
      { label: "TBD_action_2", href: "#paper-pattern" }
    ],

    searchPlaceholder: "TBD_searchPlaceholder"
  },

  // ═══════════════════════════════════════════════════════════════════════
  //  SECTION 4 — BREADCRUMBS + QUICK ANSWER
  // ═══════════════════════════════════════════════════════════════════════

  // 4–5 items. Ends with current page. Each url absolute path from /.
  breadcrumbs: [
    { name: "Home", url: "/" },
    { name: "Past Papers", url: "/past-papers/" },
    { name: "TBD_regionLabel", url: "/past-papers/TBD_region/" },
    { name: "TBD_boardShort", url: "/past-papers/TBD_region/TBD_boardSlug/" },
    { name: "TBD_classAndSubject", url: "TBD_pagePath" }
  ],

  quickAnswer: {
    // 60+ WORDS. Direct answer to "what is the paper, how many marks,
    // what duration, what passing marks". Cite real numbers.
    // This appears as a highlighted box near the top of the page.
    text: "TBD_60_plus_words_with_real_numbers_marks_duration_passing",

    // 4–6 key facts. Label + value pairs.
    facts: [
      { label: "Total marks", value: "TBD" },
      { label: "Theory duration", value: "TBD" },
      { label: "Passing marks", value: "TBD" },
      { label: "Medium", value: "TBD" },
      { label: "Paper sections", value: "TBD" }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════════
  //  SECTION 5 — ARCHIVE STATISTICS
  // ═══════════════════════════════════════════════════════════════════════

  archiveStats: {
    // ≥ 1. Count of papers in the `papers` array below.
    totalPapers: 1,
    yearsCovered: { from: 2021, to: 2026 },
    // Array of session codes: "Annual-I", "Annual-II", "Supplementary", "Overseas"
    sessions: ["Annual-I", "Annual-II"],
    // Array: "English" | "Urdu" | "Sindhi" | "Both"
    mediumsAvailable: ["English"],
    totalMarks: 75,
    passPercentage: 33,
    verifiedOn: "2026-12-06"
  },

  // ═══════════════════════════════════════════════════════════════════════
  //  SECTION 6 — EXAMINATION OVERVIEW
  // ═══════════════════════════════════════════════════════════════════════

  examinationOverview: {
    // Section H2 — 6–10 words.
    heading: "TBD_subject_board_class_examination_overview",

    // EXACTLY 2 paragraphs. Each MUST be 60+ WORDS.
    // Paragraph 1: What the exam is, when held, who takes it.
    // Paragraph 2: How it's structured, marking approach, time.
    // Both MUST mention subject + board + class.
    paragraphsHtml: [
      "TBD_60_plus_word_paragraph_1_about_the_exam_context",
      "TBD_60_plus_word_paragraph_2_about_structure_and_marking"
    ],

    // 4–6 key facts about the exam.
    keyPoints: [
      { label: "Board", value: "TBD_boardShort" },
      { label: "Conducting authority", value: "TBD" },
      { label: "Session cycle", value: "TBD" },
      { label: "Paper pattern", value: "TBD" },
      { label: "Syllabus basis", value: "TBD" }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════════
  //  SECTION 7 — PAPER PATTERN
  // ═══════════════════════════════════════════════════════════════════════

  paperPattern: {
    heading: "TBD_subject_paper_pattern_heading",

    // 40+ words. Explains the overall pattern.
    intro: "TBD_40_plus_words_about_paper_pattern_overview",

    // ≥ 2 sections. For Punjab boards: A (MCQs), B (Short), C (Long).
    // For FBISE: different structure. Be truthful.
    sections: [
      {
        name: "Section A — TBD",
        type: "Objective",        // "Objective" | "Subjective"
        marks: 15,                 // number > 0
        questions: "TBD_question_count",  // e.g. "15 MCQs, all attempted"
        // 30+ words describing this section
        description: "TBD_30_plus_words_describing_this_section"
      },
      {
        name: "Section B — TBD",
        type: "Subjective",
        marks: 36,
        questions: "TBD_question_count",
        description: "TBD_30_plus_words_describing_this_section"
      }
    ],

    totalMarks: 75,
    passingMarks: 25,

    // Optional context. String or omit.
    notes: "TBD_notes_or_omit"
  },

  // ═══════════════════════════════════════════════════════════════════════
  //  SECTION 8 — EXAMINATION TIMINGS
  // ═══════════════════════════════════════════════════════════════════════

  examinationTimings: {
    heading: "TBD_subject_timing_heading",
    totalDuration: "TBD",             // e.g. "2 hours 10 minutes"
    theoryDuration: "TBD",
    practicalDuration: undefined,     // string if practical exists, else undefined

    // Optional section-wise breakdown. 2–5 items.
    sectionTimings: [
      { section: "Section A", duration: "15 minutes" },
      { section: "Section B", duration: "55 minutes" },
      { section: "Section C", duration: "50 minutes" }
    ],

    verifiedOn: "2026-12-06",
    // Where you verified timings from.
    verificationNote: "TBD_verification_source_reference"
  },

  // ═══════════════════════════════════════════════════════════════════════
  //  SECTION 9 — PREPARATION GUIDE
  // ═══════════════════════════════════════════════════════════════════════

  preparationGuide: {
    heading: "TBD_subject_preparation_heading",

    // 40+ words. Sets the tone for the strategy below.
    intro: "TBD_40_plus_words_introducing_preparation_approach",

    // ≥ 5 strategy items. Each has title (3–6 words) + text (30+ words).
    // Each text MUST mention subject or board or class.
    strategy: [
      {
        title: "TBD_strategy_title_1",
        text: "TBD_30_plus_words_strategy_item_1"
      },
      {
        title: "TBD_strategy_title_2",
        text: "TBD_30_plus_words_strategy_item_2"
      },
      {
        title: "TBD_strategy_title_3",
        text: "TBD_30_plus_words_strategy_item_3"
      },
      {
        title: "TBD_strategy_title_4",
        text: "TBD_30_plus_words_strategy_item_4"
      },
      {
        title: "TBD_strategy_title_5",
        text: "TBD_30_plus_words_strategy_item_5"
      }
    ],

    // ≥ 3 mistakes. Each text 25+ words, subject-specific.
    commonMistakesHeading: "Common mistakes to avoid",
    mistakes: [
      { title: "TBD_mistake_title_1", text: "TBD_25_plus_words_mistake_1" },
      { title: "TBD_mistake_title_2", text: "TBD_25_plus_words_mistake_2" },
      { title: "TBD_mistake_title_3", text: "TBD_25_plus_words_mistake_3" }
    ],

    // ≥ 3 items. Each a single concrete tip.
    timeManagementTips: [
      "TBD_time_tip_1",
      "TBD_time_tip_2",
      "TBD_time_tip_3"
    ]
  },

  // ═══════════════════════════════════════════════════════════════════════
  //  SECTION 10 — SYLLABUS INFORMATION
  // ═══════════════════════════════════════════════════════════════════════

  syllabusInfo: {
    heading: "TBD_subject_syllabus_heading",

    // 40+ words. Current chapters, syllabus basis (PECTAA/NCP/etc).
    currentSyllabus: "TBD_40_plus_words_about_current_syllabus",

    // 40+ words. Historical changes, what's different from prior years.
    historicalRelevance: "TBD_40_plus_words_about_historical_syllabus_changes",

    smartSyllabus: {
      applicable: false,     // boolean
      details: "TBD_details_about_smart_syllabus_applicability"
    },

    // ≥ 4 chapters. Number = chapter number in textbook, or 1..N.
    // Omit `marks` if you don't know per-chapter marks.
    chaptersCovered: [
      { number: 1, title: "TBD_chapter_1", marks: 0 },
      { number: 2, title: "TBD_chapter_2", marks: 0 },
      { number: 3, title: "TBD_chapter_3", marks: 0 },
      { number: 4, title: "TBD_chapter_4", marks: 0 }
    ],

    // Optional array of excluded topics. Empty array if none.
    excludedTopics: []
  },

  // ═══════════════════════════════════════════════════════════════════════
  //  SECTION 11 — FAQs
  // ═══════════════════════════════════════════════════════════════════════

  faqs: {
    heading: "TBD_subject_faq_heading",

    // ≥ 8 items. Each answer 10+ words. Every answer MUST mention
    // subject, board, or class — not generic boilerplate.
    items: [
      { q: "TBD_question_1", a: "TBD_answer_1_10_plus_words" },
      { q: "TBD_question_2", a: "TBD_answer_2_10_plus_words" },
      { q: "TBD_question_3", a: "TBD_answer_3_10_plus_words" },
      { q: "TBD_question_4", a: "TBD_answer_4_10_plus_words" },
      { q: "TBD_question_5", a: "TBD_answer_5_10_plus_words" },
      { q: "TBD_question_6", a: "TBD_answer_6_10_plus_words" },
      { q: "TBD_question_7", a: "TBD_answer_7_10_plus_words" },
      { q: "TBD_question_8", a: "TBD_answer_8_10_plus_words" }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════════
  //  SECTION 12 — RELATED RESOURCES
  // ═══════════════════════════════════════════════════════════════════════

  relatedResources: {
    heading: "TBD_related_resources_heading",

    // ≥ 3 links. type is one of: notes | textbook | pairing-scheme | past-paper | guide
    links: [
      {
        title: "TBD_link_title_1",
        description: "TBD_link_description_1",
        url: "/TBD_link_url_1/",
        type: "notes"
      },
      {
        title: "TBD_link_title_2",
        description: "TBD_link_description_2",
        url: "/TBD_link_url_2/",
        type: "textbook"
      },
      {
        title: "TBD_link_title_3",
        description: "TBD_link_description_3",
        url: "/TBD_link_url_3/",
        type: "past-paper"
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════════════
  //  SECTION 13 — SOURCES
  // ═══════════════════════════════════════════════════════════════════════

  // ≥ 2 items. Real https:// URLs only.
  sources: [
    {
      label: "TBD_board_official_name",
      url: "https://TBD",
      verifiedOn: "2026-12-06",
      relevance: "TBD_why_this_source_matters"
    },
    {
      label: "PECTAA Syllabus & Model Papers",
      url: "https://pectaa.edu.pk/books-and-publications/",
      verifiedOn: "2026-12-06",
      relevance: "Confirms chapter list and paper pattern used above."
    }
  ],

  // ═══════════════════════════════════════════════════════════════════════
  //  SECTION 14 — AUTHOR
  // ═══════════════════════════════════════════════════════════════════════

  // Do not change these unless the site's lead author changes.
  author: {
    name: "Malik Muhammad Ahsan Jahangir",
    role: "Lead Academic Author",
    qualifications: "BS (Hons) Microbiology & MPhil Biotechnology",
    initials: "MA",
    profileUrl: "/authors/"
  },
  reviewer: {
    name: "Malik Muhammad Ahsan Jahangir",
    role: "Editorial Reviewer",
    qualifications: "MPhil Biotechnology"
  },

  // ═══════════════════════════════════════════════════════════════════════
  //  SECTION 15 — SEO / GEO
  // ═══════════════════════════════════════════════════════════════════════

  seo: {
    // CRITICAL: count characters. 50–60 chars EXACTLY.
    // Format: "Class <N> <Subject> Past Papers <Board> <Year> | ..."
    // Example 57 chars: "Class 10 English Past Papers BISE Rawalpindi 2026 | PDFs"
    title: "TBD_50_to_60_chars_exactly",

    // CRITICAL: 140–160 chars EXACTLY. Contains subject, board, marks, year.
    // Example 155 chars: "Download BISE Rawalpindi Class 10 English past
    //   papers 2021-2026 with verified PDFs, paper pattern, unit-wise
    //   marks, and a PECTAA 2026-27 prep guide."
    description: "TBD_140_to_160_chars_exactly",

    // GLOBALLY UNIQUE across ALL subject pages. Lowercase.
    // Pattern: "class <N> <subject> past papers <board> board"
    primaryKeyword: "TBD_class_N_subject_past_papers_board_board",

    // 3–5 secondary keywords, distinct from primary.
    secondaryKeywords: [
      "TBD_secondary_1",
      "TBD_secondary_2",
      "TBD_secondary_3"
    ],

    // One of: informational | navigational | commercial | transactional
    // Use "informational" for past-paper pages.
    intent: "informational",

    canonical: "https://taleemmarkaz.com/TBD_pagePath_without_leading_2026",
    language: "en-PK",
    geoRegion: "PK-PB",          // PK-PB | PK-SD | PK-KP | PK-BA | PK-GB | PK-JK | PK-IS
    geoPlacename: "TBD_city_region_pakistan",

    schema: {
      type: "FAQPage",
      data: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: []           // leave empty, populated from faqs at render
      }
    },
    noindex: false
  },

  // ═══════════════════════════════════════════════════════════════════════
  //  PAPERS ARCHIVE
  // ═══════════════════════════════════════════════════════════════════════

  // ≥ 1 item. Each paper: year, session, medium, paperType, group, pdfUrl, verifiedOn.
  // pdfUrl may be a real URL OR omit it (undefined) — but NEVER write "TBD_".
  papers: [
    {
      year: 2026,
      session: "Annual-I",
      medium: "English",
      paperType: "Theory",
      group: "Science",
      pageCount: 4,
      verifiedOn: "2026-12-06",
      notes: "TBD_optional_notes_or_omit"
    }
  ],

  // ═══════════════════════════════════════════════════════════════════════
  //  GOVERNANCE
  // ═══════════════════════════════════════════════════════════════════════

  // "draft" → hidden from build (safe to save incomplete)
  // "verified" → published; file must pass ALL gates + no TBD_ anywhere
  // "archived" → hidden but preserved
  status: "draft",

  verificationNotes: "TBD_what_remains_unverified_before_flipping_to_verified"
};

// ═══════════════════════════════════════════════════════════════════════════
//  FINAL SELF-CHECK — do not submit until every box is checked
// ═══════════════════════════════════════════════════════════════════════════
//
//  ☐ All strings use double quotes "..." (no single quotes anywhere)
//  ☐ gradeNumber is spelled gradeNumber (not grade)
//  ☐ subjectSlug is spelled subjectSlug (not subject)
//  ☐ pagePath ends with /
//  ☐ pagePath matches /past-papers/{region}/{boardSlug}/class-{N}-{subjectSlug}/
//  ☐ seo.title is 50–60 characters (count them!)
//  ☐ seo.description is 140–160 characters (count them!)
//  ☐ hero.leadHtml ≥ 40 words
//  ☐ quickAnswer.text ≥ 60 words
//  ☐ examinationOverview.paragraphsHtml has exactly 2 items, each ≥ 60 words
//  ☐ preparationGuide.strategy has ≥ 5 items
//  ☐ preparationGuide.mistakes has ≥ 3 items
//  ☐ syllabusInfo.chaptersCovered has ≥ 4 items
//  ☐ faqs.items has ≥ 8 items
//  ☐ relatedResources.links has ≥ 3 items
//  ☐ sources has ≥ 2 items
//  ☐ papers has ≥ 1 item
//  ☐ Every verifiedOn is YYYY-MM-DD (today's date)
//  ☐ NO string contains "TBD_"
//  ☐ Every paragraph mentions subject OR board OR class (not generic)
//  ☐ No sentence copied from another subject's file
//  ☐ status is "verified"
//
//  If any box is unchecked, change status to "draft" and add a TODO comment
//  explaining what remains. Do NOT ship a file with unchecked boxes as
//  "verified" — the build will fail and block production.
//
// ═══════════════════════════════════════════════════════════════════════════