/**
 * TaleemMarkaz — Past Papers Type Contracts
 * Two models: PastPaperBoard (hub) + PastPaperSubject (individual subject pages)
 */

export type Region =
  | 'punjab' | 'sindh' | 'kpk' | 'federal'
  | 'balochistan' | 'ajk' | 'gilgit-baltistan' | 'private';

export type PaperSession = 'Annual-I' | 'Annual-II' | 'Supplementary' | 'Overseas';
export type PaperMedium = 'English' | 'Urdu' | 'Sindhi' | 'Both';
export type PaperType = 'Theory' | 'Practical' | 'PBA' | 'Objective' | 'Subjective';
export type PaperStatus = 'verified' | 'draft' | 'archived';

// ─── BOARD HUB (for existing 33 URLs) ─────────────────────
// (skeleton only — fleshed out later)

export interface PastPaperBoard {
  region: Region;
  boardSlug: string;
  boardName: string;
  shortName: string;
  pagePath: string;
  status: PaperStatus;
  // ... rest filled in when hub template is created
}

// ─── SUBJECT PAGE (the new template) ──────────────────────

export interface PastPaper {
  year: number;
  session: PaperSession;
  medium: PaperMedium;
  paperType: PaperType;
  group?: 'Science' | 'Arts' | 'Commerce' | 'General' | 'Humanities';
  pdfUrl?: string;
  pageCount?: number;
  verifiedOn: string;   // YYYY-MM-DD
  notes?: string;
}

export interface PastPaperSubject {
  // ─── 1. IDENTITY ─────────────────────────────────────────
  region: Region;
  boardSlug: string;
  boardName: string;         // 'BISE Lahore'
  boardShort: string;        // 'Lahore Board'
  classNumber: 9 | 10 | 11 | 12;
  className: string;         // 'Class 10' | '1st Year' | '2nd Year'
  classLevel: string;        // 'SSC Part II' | 'HSSC Part I'
  subjectSlug: string;       // 'physics'
  subjectName: string;       // 'Physics'
  subjectNameUrdu?: string;
  paperCategory: 'compulsory' | 'elective';
  streamsApplicable: string[]; // ['Science', 'Pre-Medical', 'Pre-Engineering']
  examYear: number;          // 2026
  examSession: string;       // 'Annual 2026'
  pagePath: string;          // '/past-papers/punjab/lahore/class-10-physics/'

  // ─── 2. METADATA ─────────────────────────────────────────
  publishedDate: string;     // YYYY-MM-DD
  modifiedDate: string;      // YYYY-MM-DD
  displayDate: string;       // '22 November 2026'
  authorDisplayDate: string; // '22 Nov 2026'

  // ─── 3. HERO ─────────────────────────────────────────────
  hero: {
    badge: string;
    h1Title: string;
    h1Highlight: string;
    leadHtml: string;        // 40+ words, subject+board specific
    actions: { label: string; href: string }[];
    searchPlaceholder: string;
  };

  // ─── 4. BREADCRUMBS + QUICK ANSWER ───────────────────────
  breadcrumbs: { name: string; url: string }[]; // ≥ 4
  quickAnswer: {
    text: string;            // 60-100 words, directly answers search intent
    facts: { label: string; value: string }[]; // 4-6 key facts
  };

  // ─── 5. ARCHIVE STATISTICS ───────────────────────────────
  archiveStats: {
    totalPapers: number;
    yearsCovered: { from: number; to: number };
    sessions: PaperSession[];
    mediumsAvailable: PaperMedium[];
    totalMarks: number;
    passPercentage: number;
    verifiedOn: string;
  };

  // ─── 6. EXAMINATION OVERVIEW ─────────────────────────────
  examinationOverview: {
    heading: string;
    paragraphsHtml: string[]; // ≥ 2, each 60+ words, subject-specific
    keyPoints: { label: string; value: string }[]; // 4-6
  };

  // ─── 7. PAPER PATTERN ────────────────────────────────────
  paperPattern: {
    heading: string;
    intro: string;           // 40+ words
    sections: {
      name: string;          // 'Section A — MCQs'
      type: string;          // 'Objective' | 'Subjective'
      marks: number;
      questions: string;     // '15 out of 15' | 'Attempt 5 of 8'
      description: string;   // 30+ words
    }[];
    totalMarks: number;
    passingMarks: number;
    notes?: string;
  };

  // ─── 8. EXAMINATION TIMINGS ──────────────────────────────
  examinationTimings: {
    heading: string;
    totalDuration: string;
    theoryDuration: string;
    practicalDuration?: string;
    sectionTimings?: { section: string; duration: string }[];
    verifiedOn: string;
    verificationNote: string; // 'Verified from BISE Lahore 2026 date sheet'
  };

  // ─── 9. PREPARATION GUIDE ────────────────────────────────
  preparationGuide: {
    heading: string;
    intro: string;           // 40+ words
    strategy: { title: string; text: string }[];    // ≥ 5
    commonMistakes: { title: string; text: string }[]; // ≥ 3
    timeManagementTips: string[]; // ≥ 3
  };

  // ─── 10. SYLLABUS INFORMATION ────────────────────────────
  syllabusInfo: {
    heading: string;
    currentSyllabus: string;     // 40+ words
    historicalRelevance: string; // 40+ words
    smartSyllabus: { applicable: boolean; details: string };
    chaptersCovered: { number: number; title: string; marks?: number }[];
    excludedTopics?: string[];
  };

  // ─── 11. FAQs ────────────────────────────────────────────
  faqs: {
    heading: string;
    items: { q: string; a: string }[]; // ≥ 8
  };

  // ─── 12. RELATED RESOURCES ───────────────────────────────
  relatedResources: {
    heading: string;
    links: {
      title: string;
      description: string;
      url: string;
      type: 'notes' | 'textbook' | 'pairing-scheme' | 'past-paper' | 'guide';
    }[];
  };

  // ─── 13. SOURCES ─────────────────────────────────────────
  sources: {
    label: string;
    url: string;
    verifiedOn: string;      // YYYY-MM-DD
    relevance: string;       // why this source matters
  }[]; // ≥ 2

  // ─── 14. AUTHOR / REVIEWER ───────────────────────────────
  author: {
    name: string;
    role: string;
    qualifications: string;
    initials: string;
    profileUrl: string;
  };
  reviewer?: { name: string; role: string; qualifications: string };

  // ─── 15. SEO / GEO ───────────────────────────────────────
  seo: {
    title: string;           // 50-60 chars, globally unique
    description: string;     // 140-160 chars, globally unique
    primaryKeyword: string;  // globally unique across ALL past-paper pages
    secondaryKeywords: string[]; // 3-5
    intent: 'informational' | 'navigational' | 'commercial' | 'transactional';
    canonical: string;
    language: string;        // 'en-PK'
    geoRegion: string;       // 'PK-PB'
    geoPlacename: string;    // 'Lahore, Punjab, Pakistan'
    schema: {
      type: 'CollectionPage' | 'FAQPage' | 'WebPage' | 'EducationalOccupationalProgram';
      data: Record<string, unknown>;
    };
    noindex: boolean;
  };

  // ─── PAPERS ARCHIVE ──────────────────────────────────────
  papers: PastPaper[];       // ≥ 1

  // ─── GOVERNANCE ──────────────────────────────────────────
  status: PaperStatus;
  verificationNotes?: string;
}
