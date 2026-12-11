/**
 * Auto-discovers every .ts file under subjects/**.
 * No script to run — Astro/Vite expands import.meta.glob at build time.
 * Empty or invalid files are silently dropped; validated at [classSubject].astro.
 */
import type { PastPaperSubject } from './types';

const modules = import.meta.glob<Record<string, unknown>>(
  './subjects/**/*.ts',
  { eager: true }
);

export const ALL_PAST_PAPERS: PastPaperSubject[] = Object.entries(modules)
  .filter(([path]) => !path.split('/').pop()!.startsWith('_'))
  .flatMap(([, mod]) =>
    Object.values(mod).filter(
      (v): v is PastPaperSubject =>
        typeof v === 'object' &&
        v !== null &&
        'subjectSlug' in v &&
        'pagePath' in v &&
        'status' in v &&
        'seo' in v
    )
  );

export const VERIFIED_PAST_PAPERS: PastPaperSubject[] = ALL_PAST_PAPERS.filter(
  (b) => b.status === 'verified'
);

export function getPastPaper(
  region: string,
  boardSlug: string,
  classNumber: number,
  subjectSlug: string
): PastPaperSubject | undefined {
  return VERIFIED_PAST_PAPERS.find(
    (b) =>
      b.region === region &&
      b.boardSlug === boardSlug &&
      b.classNumber === classNumber &&
      b.subjectSlug === subjectSlug
  );
}

export function getPapersForBoard(region: string, boardSlug: string): PastPaperSubject[] {
  return VERIFIED_PAST_PAPERS
    .filter((b) => b.region === region && b.boardSlug === boardSlug)
    .sort((a, b) => a.classNumber - b.classNumber || a.subjectSlug.localeCompare(b.subjectSlug));
}

export function getPapersForSubject(
  region: string,
  boardSlug: string,
  subjectSlug: string
): PastPaperSubject[] {
  return VERIFIED_PAST_PAPERS
    .filter((b) => b.region === region && b.boardSlug === boardSlug && b.subjectSlug === subjectSlug)
    .sort((a, b) => a.classNumber - b.classNumber);
}
