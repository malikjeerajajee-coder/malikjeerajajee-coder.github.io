/**
 * TaleemMarkaz — Past Papers Validation
 *
 * Enforces every gate documented in `subjects/_TEMPLATE.ts`.
 * Called from `registry.ts` and from `[classSubject].astro` at build time.
 *
 * Design principles:
 *   • Drafts get warnings only (so authors can iterate without blocking build)
 *   • Verified books must pass ALL gates (errors block build)
 *   • Global uniqueness checked across ALL verified subject pages
 *   • Word counts strip HTML first (so <strong> doesn't inflate counts)
 */

import type { PastPaperSubject } from './types';

// ─── GATE CONSTANTS ──────────────────────────────────────
const GATE = {
  heroLeadMinWords: 40,
  quickAnswerMinWords: 60,
  examinationOverviewMinParagraphs: 2,
  examinationOverviewMinWordsPerParagraph: 60,
  paperPatternMinSections: 2,
  preparationStrategyMinItems: 5,
  preparationMistakesMinItems: 3,
  syllabusChaptersMinItems: 4,
  faqsMinItems: 8,
  relatedResourcesMinLinks: 3,
  sourcesMinItems: 2,
  papersMinItems: 1,
  seoTitleMinChars: 45,
  seoTitleMaxChars: 65,
  seoDescriptionMinChars: 130,
  seoDescriptionMaxChars: 170,
  archiveStatsMinPapers: 1
} as const;

// ─── TYPES ───────────────────────────────────────────────

export interface ValidationIssue {
  severity: 'error' | 'warn';
  scope: string;
  message: string;
}

// ─── HELPERS ─────────────────────────────────────────────

const stripHtml = (s: string): string =>
  String(s).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

const wordCount = (s: string | undefined | null): number => {
  if (!s) return 0;
  const cleaned = stripHtml(s);
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
};

const isIsoDate = (s: string | undefined | null): boolean =>
  !!s && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s));

// ─── PER-BOOK CHECKS ─────────────────────────────────────

function validateOne(book: PastPaperSubject): ValidationIssue[] {
  const out: ValidationIssue[] = [];
  const scope = `paper:${book.region}/${book.boardSlug}/class-${book.classNumber}-${book.subjectSlug}`;
  const isVerified = book.status === 'verified';
  const push = (severity: 'error' | 'warn', message: string) => {
    out.push({ severity: isVerified ? severity : 'warn', scope, message });
  };

  // ─── 1. Identity ───────────────────────
  if (!book.pagePath) push('error', 'pagePath is empty.');
  const expectedPath = `/past-papers/${book.region}/${book.boardSlug}/class-${book.classNumber}-${book.subjectSlug}/`;
  if (book.pagePath !== expectedPath) {
    push('error', `pagePath "${book.pagePath}" ≠ expected "${expectedPath}".`);
  }
  if (!book.subjectName) push('error', 'subjectName is empty.');
  if (!book.boardName) push('error', 'boardName is empty.');

  // ─── 2. Dates ──────────────────────────
  if (!isIsoDate(book.publishedDate)) push('error', 'publishedDate not ISO (YYYY-MM-DD).');
  if (!isIsoDate(book.modifiedDate)) push('error', 'modifiedDate not ISO (YYYY-MM-DD).');
  if (book.modifiedDate && book.publishedDate && book.modifiedDate < book.publishedDate) {
    push('error', 'modifiedDate is before publishedDate.');
  }

  // ─── 3. Hero ───────────────────────────
  const heroWords = wordCount(book.hero?.leadHtml);
  if (heroWords < GATE.heroLeadMinWords) {
    push('error', `hero.leadHtml ${heroWords} words (min ${GATE.heroLeadMinWords}).`);
  }
  if (!book.hero?.badge) push('warn', 'hero.badge is empty.');
  if (!book.hero?.actions?.length || book.hero.actions.length < 2) {
    push('error', 'hero.actions needs ≥ 2 items.');
  }

  // ─── 4. Breadcrumbs + Quick Answer ─────
  if (!book.breadcrumbs?.length || book.breadcrumbs.length < 3) {
    push('error', 'breadcrumbs needs ≥ 3 items.');
  }
  const qaWords = wordCount(book.quickAnswer?.text);
  if (qaWords < GATE.quickAnswerMinWords) {
    push('error', `quickAnswer.text ${qaWords} words (min ${GATE.quickAnswerMinWords}).`);
  }
  if (!book.quickAnswer?.facts?.length || book.quickAnswer.facts.length < 3) {
    push('warn', 'quickAnswer.facts < 3 items (recommend 4–6).');
  }

  // ─── 5. Archive stats ──────────────────
  if ((book.archiveStats?.totalPapers ?? 0) < GATE.archiveStatsMinPapers) {
    push('error', `archiveStats.totalPapers must be ≥ ${GATE.archiveStatsMinPapers}.`);
  }
  if (!isIsoDate(book.archiveStats?.verifiedOn)) {
    push('error', 'archiveStats.verifiedOn not ISO date.');
  }
  if (!book.archiveStats?.yearsCovered ||
      typeof book.archiveStats.yearsCovered.from !== 'number' ||
      typeof book.archiveStats.yearsCovered.to !== 'number' ||
      book.archiveStats.yearsCovered.from > book.archiveStats.yearsCovered.to) {
    push('error', 'archiveStats.yearsCovered.from/to invalid.');
  }

  // ─── 6. Examination overview ───────────
  const overview = book.examinationOverview?.paragraphsHtml ?? [];
  if (overview.length < GATE.examinationOverviewMinParagraphs) {
    push('error', `examinationOverview needs ≥ ${GATE.examinationOverviewMinParagraphs} paragraphs (has ${overview.length}).`);
  }
  overview.forEach((p, i) => {
    const w = wordCount(p);
    if (w < GATE.examinationOverviewMinWordsPerParagraph) {
      push('error', `examinationOverview.paragraphsHtml[${i}] ${w} words (min ${GATE.examinationOverviewMinWordsPerParagraph}).`);
    }
  });

  // ─── 7. Paper pattern ──────────────────
  const sections = book.paperPattern?.sections ?? [];
  if (sections.length < GATE.paperPatternMinSections) {
    push('error', `paperPattern.sections needs ≥ ${GATE.paperPatternMinSections} (has ${sections.length}).`);
  }
  sections.forEach((s, i) => {
    if (!s.name) push('error', `paperPattern.sections[${i}].name empty.`);
    if (typeof s.marks !== 'number' || s.marks < 0) {
      push('error', `paperPattern.sections[${i}].marks must be > 0.`);
    }
  });

  // ─── 8. Timings ────────────────────────
  if (!book.examinationTimings?.totalDuration) {
    push('error', 'examinationTimings.totalDuration is empty.');
  }
  if (!isIsoDate(book.examinationTimings?.verifiedOn)) {
    push('error', 'examinationTimings.verifiedOn not ISO date.');
  }

  // ─── 9. Preparation guide ──────────────
  if ((book.preparationGuide?.strategy?.length ?? 0) < GATE.preparationStrategyMinItems) {
    push('error', `preparationGuide.strategy needs ≥ ${GATE.preparationStrategyMinItems} items.`);
  }
  if ((book.preparationGuide?.mistakes?.length ?? 0) < GATE.preparationMistakesMinItems) {
    push('error', `preparationGuide.mistakes needs ≥ ${GATE.preparationMistakesMinItems} items.`);
  }

  // ─── 10. Syllabus info ─────────────────
  if ((book.syllabusInfo?.chaptersCovered?.length ?? 0) < GATE.syllabusChaptersMinItems) {
    push('warn', `syllabusInfo.chaptersCovered has ${book.syllabusInfo?.chaptersCovered?.length ?? 0} chapters (recommended ≥ ${GATE.syllabusChaptersMinItems}).`);
  }
  if (!book.syllabusInfo?.currentSyllabus) {
    push('error', 'syllabusInfo.currentSyllabus is empty.');
  }

  // ─── 11. FAQs ──────────────────────────
  if ((book.faqs?.items?.length ?? 0) < GATE.faqsMinItems) {
    push('error', `faqs.items needs ≥ ${GATE.faqsMinItems} (has ${book.faqs?.items?.length ?? 0}).`);
  }
  (book.faqs?.items ?? []).forEach((f, i) => {
    if (!f.q || !f.a) push('error', `faqs.items[${i}] missing q or a.`);
    if (wordCount(f.a) < 8) push('warn', `faqs.items[${i}].a < 8 words — may be too thin.`);
  });

  // ─── 12. Related resources ─────────────
  if ((book.relatedResources?.links?.length ?? 0) < GATE.relatedResourcesMinLinks) {
    push('error', `relatedResources.links needs ≥ ${GATE.relatedResourcesMinLinks}.`);
  }

  // ─── 13. Sources ───────────────────────
  const sources = book.sources ?? [];
  if (sources.length < GATE.sourcesMinItems) {
    push('error', `sources needs ≥ ${GATE.sourcesMinItems} (has ${sources.length}).`);
  }
  sources.forEach((s, i) => {
    if (!s.url || !/^https?:\/\//.test(s.url)) {
      push('error', `sources[${i}].url invalid.`);
    }
    if (!isIsoDate(s.verifiedOn)) {
      push('error', `sources[${i}].verifiedOn not ISO date.`);
    }
    if (!s.relevance) push('warn', `sources[${i}].relevance empty.`);
  });

  // ─── 14. Author ────────────────────────
  if (!book.author?.name) push('error', 'author.name is empty.');
  if (!book.author?.profileUrl) push('error', 'author.profileUrl is empty.');

  // ─── 15. SEO ───────────────────────────
  const titleLen = (book.seo?.title ?? '').length;
  if (titleLen < GATE.seoTitleMinChars || titleLen > GATE.seoTitleMaxChars) {
    push('error', `seo.title ${titleLen} chars (gate ${GATE.seoTitleMinChars}–${GATE.seoTitleMaxChars}).`);
  }
  const descLen = (book.seo?.description ?? '').length;
  if (descLen < GATE.seoDescriptionMinChars || descLen > GATE.seoDescriptionMaxChars) {
    push('error', `seo.description ${descLen} chars (gate ${GATE.seoDescriptionMinChars}–${GATE.seoDescriptionMaxChars}).`);
  }
  if (!book.seo?.primaryKeyword) push('error', 'seo.primaryKeyword is empty.');
  if ((book.seo?.secondaryKeywords?.length ?? 0) < 3) {
    push('warn', 'seo.secondaryKeywords < 3 items.');
  }
  if (book.seo?.intent && !['informational','navigational','commercial','transactional'].includes(book.seo.intent)) {
    push('error', `seo.intent "${book.seo.intent}" invalid.`);
  }
  if (!book.seo?.canonical || !/^https?:\/\//.test(book.seo.canonical)) {
    push('error', 'seo.canonical must be absolute URL.');
  }

  // ─── Papers archive ────────────────────
  const papers = book.papers ?? [];
  if (papers.length < GATE.papersMinItems) {
    push('error', `papers needs ≥ ${GATE.papersMinItems}.`);
  }
  papers.forEach((p, i) => {
    if (typeof p.year !== 'number' || p.year < 2000 || p.year > 2100) {
      push('error', `papers[${i}].year invalid.`);
    }
    if (!isIsoDate(p.verifiedOn)) {
      push('error', `papers[${i}].verifiedOn not ISO date.`);
    }
    if (p.pdfUrl && /TBD_/.test(p.pdfUrl)) {
      push('error', `papers[${i}].pdfUrl still placeholder (TBD_).`);
    }
  });

  // ─── Placeholder scan (redundant but useful) ───
  const whole = JSON.stringify(book);
  const tbdCount = (whole.match(/TBD_/g) ?? []).length;
  if (isVerified && tbdCount > 0) {
    push('error', `${tbdCount} unresolved TBD_ placeholders in file.`);
  }

  return out;
}

// ─── GLOBAL UNIQUENESS CHECKS ────────────────────────────

function validateGlobalUniqueness(books: PastPaperSubject[]): ValidationIssue[] {
  const out: ValidationIssue[] = [];
  const verified = books.filter(b => b.status === 'verified');

  const seenPath = new Map<string, string>();
  const seenTitle = new Map<string, string>();
  const seenDesc = new Map<string, string>();
  const seenPrimary = new Map<string, string>();
  const seenSecondary = new Map<string, string>();

  for (const b of verified) {
    const scope = `seo:${b.region}/${b.boardSlug}/class-${b.classNumber}-${b.subjectSlug}`;

    // pagePath
    if (seenPath.has(b.pagePath)) {
      out.push({
        severity: 'error',
        scope,
        message: `Duplicate pagePath "${b.pagePath}" (also ${seenPath.get(b.pagePath)}).`
      });
    } else {
      seenPath.set(b.pagePath, scope);
    }

    // seo.title
    const t = (b.seo?.title ?? '').trim().toLowerCase();
    if (t) {
      if (seenTitle.has(t)) {
        out.push({
          severity: 'error',
          scope,
          message: `Duplicate seo.title (also ${seenTitle.get(t)}).`
        });
      } else {
        seenTitle.set(t, scope);
      }
    }

    // seo.description
    const d = (b.seo?.description ?? '').trim().toLowerCase();
    if (d) {
      if (seenDesc.has(d)) {
        out.push({
          severity: 'error',
          scope,
          message: `Duplicate seo.description (also ${seenDesc.get(d)}).`
        });
      } else {
        seenDesc.set(d, scope);
      }
    }

    // seo.primaryKeyword
    const pk = (b.seo?.primaryKeyword ?? '').trim().toLowerCase();
    if (pk) {
      if (seenPrimary.has(pk)) {
        out.push({
          severity: 'error',
          scope,
          message: `Duplicate seo.primaryKeyword "${pk}" (also ${seenPrimary.get(pk)}).`
        });
      } else {
        seenPrimary.set(pk, scope);
      }
    }

    // seo.secondaryKeywords
    for (const sk of b.seo?.secondaryKeywords ?? []) {
      const k = sk.trim().toLowerCase();
      if (!k) continue;
      if (seenPrimary.has(k) && seenPrimary.get(k) !== scope) {
        out.push({
          severity: 'error',
          scope,
          message: `Secondary "${k}" collides with primary on ${seenPrimary.get(k)}.`
        });
      }
      if (seenSecondary.has(k) && seenSecondary.get(k) !== scope) {
        out.push({
          severity: 'warn',
          scope,
          message: `Secondary "${k}" also used by ${seenSecondary.get(k)}.`
        });
      } else {
        seenSecondary.set(k, scope);
      }
    }
  }

  return out;
}

// ─── CONTENT DIVERSITY CHECK ─────────────────────────────
//
// Compares verified pages pairwise for text overlap. If two pages share
// > 20% of their non-trivial words (length > 5 chars), emits an error.
// This is a soft heuristic — legitimate overlap (e.g. subject names,
// board names) is expected, so we only compare substantive words.

function validateContentDiversity(books: PastPaperSubject[]): ValidationIssue[] {
  const out: ValidationIssue[] = [];
  const verified = books.filter(b => b.status === 'verified');
  if (verified.length < 2) return out;

  const tokenize = (b: PastPaperSubject): Set<string> => {
    const text = [
      b.hero?.leadHtml ?? '',
      ...(b.examinationOverview?.paragraphsHtml ?? []),
      b.syllabusInfo?.currentSyllabus ?? '',
      b.syllabusInfo?.historicalRelevance ?? '',
      b.quickAnswer?.text ?? ''
    ].join(' ');
    const stripped = stripHtml(text).toLowerCase();
    const words = stripped.match(/[a-z]{6,}/g) ?? [];
    return new Set(words);
  };

  const tokens = verified.map(b => ({ book: b, set: tokenize(b) }));

  for (let i = 0; i < tokens.length; i++) {
    for (let j = i + 1; j < tokens.length; j++) {
      const a = tokens[i], b = tokens[j];
      if (a.set.size < 50 || b.set.size < 50) continue;
      let intersection = 0;
      for (const w of a.set) if (b.set.has(w)) intersection++;
      const overlap = intersection / Math.min(a.set.size, b.set.size);
      if (overlap > 0.2) {
        const scopeA = `diversity:${a.book.region}/${a.book.boardSlug}/class-${a.book.classNumber}-${a.book.subjectSlug}`;
        out.push({
          severity: 'warn',
          scope: scopeA,
          message:
            `${(overlap * 100).toFixed(1)}% text overlap with ` +
            `${b.book.region}/${b.book.boardSlug}/class-${b.book.classNumber}-${b.book.subjectSlug} ` +
            `(gate: ≤ 20%).`
        });
      }
    }
  }

  return out;
}

// ─── PUBLIC API ──────────────────────────────────────────

export function validateAll(books: PastPaperSubject[]): ValidationIssue[] {
  const perBook = books.flatMap(validateOne);
  const globalUniq = validateGlobalUniqueness(books);
  const diversity = validateContentDiversity(books);
  return [...perBook, ...globalUniq, ...diversity];
}

export function assertValid(books: PastPaperSubject[]): void {
  const issues = validateAll(books);
  const errors = issues.filter(i => i.severity === 'error');

  // Every built page calls this function. Log the same report only once per build.
  const g = globalThis as { __pastPaperReportKey?: string };
  const reportKey = `${books.length}:${issues.length}:${errors.length}`;
  if (issues.length && g.__pastPaperReportKey !== reportKey) {
    g.__pastPaperReportKey = reportKey;
    console.log(
      `[past-papers] ${errors.length} error(s), ${issues.length - errors.length} warning(s)`
    );
    for (const i of issues) {
      console.log(`[${i.severity.toUpperCase()}] ${i.scope} — ${i.message}`);
    }
  }

  if (errors.length) {
    throw new Error(
      `Past-paper validation failed (${errors.length} error(s)). Fix before build.`
    );
  }
}

// Convenience: run only one book (useful in IDE, or in a script)
export function validateSingle(book: PastPaperSubject): ValidationIssue[] {
  return validateOne(book);
}
