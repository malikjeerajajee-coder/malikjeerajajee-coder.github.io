/**
 * Internal link normaliser.
 *
 * Past-paper and textbook data files contain some legacy URL shapes such as
 * `/textbooks/punjab/class-12/physics/` or `/notes/class-12/biology/`
 * that never had matching pages. This helper maps those URLs to the closest
 * page that really exists, so the site does not send users to 404s.
 */
import { VERIFIED_BOOKS } from '@/data/textbooks/registry';
import { VERIFIED_PAST_PAPERS } from '@/data/past-papers/registry';
import { BOARD_SLUGS, BOARD_ALIASES, REGIONS } from '@/data/past-papers/boards';

const PAIRING_SUBJECTS = new Set([
  'english',
  'urdu',
  'mathematics',
  'physics',
  'chemistry',
  'biology',
  'computer-science',
  'pakistan-studies',
  'islamic-studies',
]);

const TEXTBOOK_BOARDS = new Set(VERIFIED_BOOKS.map((b) => b.boardSlug as string));
const REGION_SLUGS = new Set(REGIONS.map((r) => r.slug as string));
const VERIFIED_PATHS = new Set(VERIFIED_PAST_PAPERS.map((p) => p.pagePath));

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

function findBook(board: string, grade: string, subject: string) {
  const books = VERIFIED_BOOKS.filter(
    (b) => b.boardSlug === board && String(b.gradeNumber) === grade
  );
  if (books.length === 0) return undefined;
  const exact = books.find((b) => b.subjectSlug === subject);
  if (exact) return exact;
  return books.find(
    (b) => b.subjectSlug.startsWith(subject + '-') || subject.startsWith(b.subjectSlug + '-')
  );
}

export function resolveInternalUrl(raw: string | undefined | null): string {
  if (!raw) return '/';
  if (/^(https?:|mailto:|tel:|#)/i.test(raw)) return raw;

  let path: string;
  try {
    path = new URL(raw, 'https://taleemmarkaz.com').pathname;
  } catch {
    return raw;
  }
  if (!path.startsWith('/')) return raw;

  const segments = path.split('/').filter(Boolean);
  const out = (p: string) => p;

  // Notes are still being built. Send any notes deep link to the notes hub.
  if (segments[0] === 'notes' || segments[0] === 'study-notes') return out('/notes/');

  // Legacy stray root-level links such as /class-12/
  if (segments.length === 1 && /^class-\d+$/.test(segments[0])) return out('/');

  // Past papers
  if (segments[0] === 'past-papers') {
    if (segments.length === 1) return out('/past-papers/');

    // /past-papers/<region>/
    if (segments.length === 2) {
      return REGION_SLUGS.has(segments[1]) ? out(`/past-papers/${segments[1]}/`) : out('/past-papers/');
    }

    // Legacy board slugs + top-level subject paths like /past-papers/biology/
    if (segments.length === 2) return out('/past-papers/');
    if (segments.length === 3 && !/^class-\d+/.test(segments[2])) {
      const key = `${segments[1]}/${segments[2]}`;
      const fixed = BOARD_ALIASES[key] ?? key;
      if (BOARD_SLUGS.has(fixed)) return out(`/past-papers/${fixed}/`);
      // /past-papers/biology/ or /past-papers/class-12/... (missing board)
      return out('/past-papers/');
    }

    if (segments.length >= 4) {
      const key = `${segments[1]}/${segments[2]}`;
      const fixed = BOARD_ALIASES[key] ?? key;
      if (!BOARD_SLUGS.has(fixed)) return out('/past-papers/');
      const boardPath = `/past-papers/${fixed}/`;
      const subjectPart = segments[3];
      const fullPath = `/${[...segments.slice(0, 3), slugify(subjectPart)].join('/')}/`;

      // Exact match, e.g. class-10-physics
      if (VERIFIED_PATHS.has(fullPath)) return out(fullPath);

      // class-10 on its own → anchor on the board page
      const classOnly = subjectPart.match(/^class-(\d+)$/);
      if (classOnly) return out(`${boardPath}#class-${classOnly[1]}`);

      // Try a loose match among verified papers for this board
      const [region, board] = fixed.split('/');
      const classMatch = subjectPart.match(/^class-(\d+)-?(.*)$/);
      if (classMatch) {
        const cls = Number(classMatch[1]);
        const wanted = slugify(classMatch[2] || '');
        const candidate = VERIFIED_PAST_PAPERS.find(
          (p) => p.region === region && p.boardSlug === board && p.classNumber === cls &&
            (p.subjectSlug === wanted || slugify(p.subjectName) === wanted)
        );
        if (candidate) return out(candidate.pagePath);
        return out(`${boardPath}#class-${cls}`);
      }

      // Legacy /past-papers/<region>/<board>/<subject>/
      const candidate = VERIFIED_PAST_PAPERS.find(
        (p) => p.region === region && p.boardSlug === board && p.subjectSlug === slugify(subjectPart)
      );
      if (candidate) return out(candidate.pagePath);
      return out(boardPath);
    }
    return out('/past-papers/');
  }

  // Textbooks
  if (segments[0] === 'textbooks') {
    if (segments.length === 1) return out('/textbooks/');
    const board = segments[1];
    if (!TEXTBOOK_BOARDS.has(board)) return out('/textbooks/');

    // /textbooks/<board>/class-10-biology/ (real book page) → keep
    if (segments.length === 3) {
      if (/^class-\d+/.test(segments[2])) {
        const m = segments[2].match(/^class-(\d+)(?:-(.+))?$/);
        if (m && !m[2]) {
          // /textbooks/<board>/class-10/
          const hasGrade = VERIFIED_BOOKS.some(
            (b) => b.boardSlug === board && String(b.gradeNumber) === m[1]
          );
          return out(hasGrade ? `/textbooks/${board}/#class-${m[1]}` : `/textbooks/${board}/`);
        }
        // Real book slug (class-10-biology) or legacy /class-10/biology/ handled below
        const real = VERIFIED_BOOKS.find((b) => b.boardSlug === board && b.slug === segments[2]);
        return real ? out(`/textbooks/${board}/${real.slug}/`) : out(`/textbooks/${board}/`);
      }
      return out(`/textbooks/${board}/`);
    }

    // /textbooks/<board>/class-10/biology/
    if (segments.length >= 4) {
      const m = segments[2].match(/^class-(\d+)$/);
      if (m) {
        const subject = slugify(segments[3]);
        const book = findBook(board, m[1], subject);
        if (book) return out(`/textbooks/${board}/${book.slug}/`);
        const hasGrade = VERIFIED_BOOKS.some(
          (b) => b.boardSlug === board && String(b.gradeNumber) === m[1]
        );
        return out(hasGrade ? `/textbooks/${board}/#class-${m[1]}` : `/textbooks/${board}/`);
      }
      const book = findBook(board, '', '');
      if (book) return out(`/textbooks/${board}/${book.slug}/`);
      return out(`/textbooks/${board}/`);
    }

    return out(`/textbooks/${board}/`);
  }

  // Legacy /board/<region>/... links → board hub
  if (segments[0] === 'board' || segments[0] === 'boards') {
    const map: Record<string, string> = {
      punjab: '/boards/punjab-board/',
      sindh: '/boards/sindh-board/',
      kpk: '/boards/kpk-board/',
      federal: '/boards/fbise/',
      fbise: '/boards/fbise/',
      balochistan: '/boards/balochistan-board/',
      ajk: '/boards/ajk-board/'
    };
    return map[segments[1]] ?? '/';
  }

  // Pairing schemes
  if (segments[0] === 'pairing-scheme' || segments[0] === 'pairing-schemes' || segments[0] === 'pairing-schemes') {
    if (segments[0] === 'pairing-scheme') {
      const m = segments.join('/').match(/^pairing-scheme\/class-(\d+)\/([^/]+)/);
      if (m) {
        const subject = slugify(m[2]);
        if (PAIRING_SUBJECTS.has(subject) && ['9', '10', '11', '12'].includes(m[1])) {
          return out(`/pairing-schemes/class-${m[1]}-${subject}/`);
        }
      }
      return out('/pairing-schemes/');
    }
  }
  if (segments[0] === 'pairing-schemes') {
    if (segments.length === 1) return out('/pairing-schemes/');
    let joined = segments.slice(1).join('/');
    // /pairing-schemes/<board>/class-10/english/
    const boardStrip = joined.match(/^(punjab|sindh|kpk|federal|balochistan|ajk)\/(.+)$/);
    if (boardStrip) joined = boardStrip[2];
    const m = joined.match(/^class-(\d+)(?:-|\/)?(.+?)\/?$/);
    if (m) {
      const subject = slugify(m[2].replace(/^class-\d+-?/, ''));
      if (PAIRING_SUBJECTS.has(subject) && ['9', '10', '11', '12'].includes(m[1])) {
        return out(`/pairing-schemes/class-${m[1]}-${subject}/`);
      }
      return out('/pairing-schemes/');
    }
    return out('/pairing-schemes/');
  }

  return raw;
}
