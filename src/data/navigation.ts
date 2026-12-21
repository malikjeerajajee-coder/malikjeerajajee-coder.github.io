/**
 * Site navigation data (Seneca / Save My Exams style).
 *
 * Builds a class -> subject -> resource tree from the real content on the site.
 * Only links to pages that exist are added. When new content is added later
 * (for example Class 11 and 12 test papers), it appears in the menu and sidebar
 * without editing the components.
 */
import { VERIFIED_BOOKS } from '@/data/textbooks/registry';
import { TEXTBOOK_BOARDS } from '@/data/textbooks';
import { VERIFIED_PAST_PAPERS } from '@/data/past-papers/registry';
import { REGIONS } from '@/data/past-papers/boards';
import { TEST_PAPER_CLASSES } from '@/data/test-papers';
import { MOCK_SUBJECTS, subjectUrl as mockSubjectUrl } from '@/data/mock-exams';
import { TOOLS } from '@/data/tools';

export interface NavLink {
  label: string;
  /** Short label used in the compact header menu. */
  short: string;
  href: string;
  meta?: string;
}

export interface NavSubject {
  name: string;
  slug: string;
  /** Main page for this subject (first available resource). */
  href: string;
  resources: NavLink[];
  pastPapers: NavLink[];
}

export interface NavClass {
  number: number;
  slug: string;
  label: string;
  ordinal: string;
  level: string;
  hubHref: string;
  subjects: NavSubject[];
}

export interface NavColumn {
  label: string;
  href: string;
  links: NavLink[];
}

/** Pairing scheme pages that exist, read from the page folder at build time. */
const PAIRING_PAGES = new Set(
  Object.keys(import.meta.glob('../pages/pairing-schemes/class-*.astro')).map((p) =>
    p.split('/').pop()!.replace('.astro', '')
  )
);

/** Subject slug names used by older data sources. */
const SLUG_ALIASES: Record<string, string[]> = {
  islamiat: ['islamiat', 'islamic-studies', 'islamiat-lazmi'],
  'islamic-studies': ['islamic-studies', 'islamiat', 'islamic-education', 'islamiat-lazmi'],
  'pakistan-studies': ['pakistan-studies', 'pakistanstudies'],
  'computer-science': ['computer-science', 'computerscience', 'computer'],
  'general-science': ['general-science', 'generalscience'],
  'general-mathematics': ['general-mathematics', 'general-maths', 'generalmath'],
  'tarjama-tul-quran': ['tarjama-tul-quran', 'tarjuma-tul-quran'],
  'tarjuma-tul-quran': ['tarjuma-tul-quran', 'tarjama-tul-quran']
};

const aliasesFor = (slug: string) => SLUG_ALIASES[slug] ?? [slug];

type SubjectSeed = [slug: string, name: string];

const MATRIC_SUBJECTS: SubjectSeed[] = [
  ['english', 'English'],
  ['urdu', 'Urdu'],
  ['islamiat', 'Islamiat'],
  ['pakistan-studies', 'Pakistan Studies'],
  ['tarjuma-tul-quran', 'Tarjama-tul-Quran'],
  ['mathematics', 'Mathematics'],
  ['physics', 'Physics'],
  ['chemistry', 'Chemistry'],
  ['biology', 'Biology'],
  ['computer-science', 'Computer Science']
];

const INTER_SUBJECTS: SubjectSeed[] = [
  ['english', 'English'],
  ['urdu', 'Urdu'],
  ['islamic-studies', 'Islamic Studies'],
  ['pakistan-studies', 'Pakistan Studies'],
  ['tarjuma-tul-quran', 'Tarjama-tul-Quran'],
  ['mathematics', 'Mathematics'],
  ['physics', 'Physics'],
  ['chemistry', 'Chemistry'],
  ['biology', 'Biology'],
  ['computer-science', 'Computer Science'],
  ['economics', 'Economics'],
  ['statistics', 'Statistics'],
  ['principles-of-accounting', 'Principles of Accounting'],
  ['civics', 'Civics']
];

const CLASS_SEEDS: { number: number; slug: string; label: string; ordinal: string; level: string; subjects: SubjectSeed[] }[] = [
  { number: 9, slug: 'class-9', label: 'Class 9', ordinal: '9th Class', level: 'Matric Part I', subjects: MATRIC_SUBJECTS },
  { number: 10, slug: 'class-10', label: 'Class 10', ordinal: '10th Class', level: 'Matric Part II', subjects: MATRIC_SUBJECTS },
  { number: 11, slug: 'class-11', label: 'Class 11', ordinal: '1st Year', level: 'Intermediate Part I', subjects: INTER_SUBJECTS },
  { number: 12, slug: 'class-12', label: 'Class 12', ordinal: '2nd Year', level: 'Intermediate Part II', subjects: INTER_SUBJECTS }
];

function buildResources(classNumber: number, slug: string): { resources: NavLink[]; pastPapers: NavLink[] } {
  const aliases = aliasesFor(slug);
  const resources: NavLink[] = [];

  // Test papers (Class 9 and 10 only, until 11 and 12 are added).
  const tpClass = TEST_PAPER_CLASSES.find((c) => c.number === classNumber);
  const tpSubject = tpClass?.subjects.find((s) => aliases.includes(s.slug));
  if (tpClass && tpSubject) {
    resources.push({
      label: 'Test Papers',
      short: `Tests (${tpSubject.totalTests})`,
      href: `/test-papers/${tpClass.slug}/${tpSubject.slug}/`,
      meta: `${tpSubject.totalTests} tests`
    });
  }

  // Mock exams.
  const mock = MOCK_SUBJECTS.find((m) => m.classNumber === classNumber && aliases.includes(m.slug));
  if (mock) {
    resources.push({
      label: 'Mock Exams',
      short: 'Mock',
      href: mockSubjectUrl(classNumber as 9 | 10, mock.slug)
    });
  }

  // Pairing schemes (Punjab / PECTAA).
  const pairingKey = aliases
    .map((a) => `class-${classNumber}-${a}`)
    .find((key) => PAIRING_PAGES.has(key));
  if (pairingKey) {
    resources.push({
      label: 'Pairing Scheme',
      short: 'Scheme',
      href: `/pairing-schemes/${pairingKey}/`
    });
  }

  // Punjab textbook page.
  const book = VERIFIED_BOOKS.find(
    (b) => b.boardSlug === 'punjab' && b.gradeNumber === classNumber && aliases.includes(b.subjectSlug)
  );
  if (book) {
    resources.push({
      label: 'Textbook (Punjab)',
      short: 'Book',
      href: `/textbooks/punjab/${book.slug}/`
    });
  }

  // Past papers, one link per board that has this subject.
  const seenBoards = new Set<string>();
  const pastPapers: NavLink[] = [];
  for (const paper of VERIFIED_PAST_PAPERS) {
    if (paper.classNumber !== classNumber || !aliases.includes(paper.subjectSlug)) continue;
    const key = `${paper.region}/${paper.boardSlug}`;
    if (seenBoards.has(key)) continue;
    seenBoards.add(key);
    pastPapers.push({
      label: `${paper.boardShort} Past Papers`,
      short: paper.boardShort.replace(/^BISE\s+/i, '').replace(/\s+Board$/i, ''),
      href: paper.pagePath
    });
  }
  pastPapers.sort((a, b) => a.label.localeCompare(b.label));

  return { resources, pastPapers };
}

export const NAV_CLASSES: NavClass[] = CLASS_SEEDS.map((seed) => {
  const subjects: NavSubject[] = seed.subjects
    .map(([slug, name]) => {
      const { resources, pastPapers } = buildResources(seed.number, slug);
      return {
        name,
        slug,
        href: resources[0]?.href ?? pastPapers[0]?.href ?? `/textbooks/`,
        resources,
        pastPapers
      };
    })
    .filter((s) => s.resources.length > 0 || s.pastPapers.length > 0);

  return {
    number: seed.number,
    slug: seed.slug,
    label: seed.label,
    ordinal: seed.ordinal,
    level: seed.level,
    hubHref: TEST_PAPER_CLASSES.some((c) => c.slug === seed.slug) ? `/test-papers/${seed.slug}/` : '/',
    subjects
  };
}).filter((c) => c.subjects.length > 0);

/** Header menu: pairing schemes, one column per class. */
export const NAV_PAIRING_COLUMNS: NavColumn[] = NAV_CLASSES.map((cls) => ({
  label: cls.label,
  href: '/pairing-schemes/',
  links: cls.subjects
    .map((s) => {
      const scheme = s.resources.find((r) => r.href.startsWith('/pairing-schemes/'));
      return scheme ? { label: s.name, short: s.name, href: scheme.href } : null;
    })
    .filter((l): l is NavLink => l !== null)
})).filter((col) => col.links.length > 0);

/** Header menu: test series, one column per class that has tests. */
export const NAV_TEST_SERIES_COLUMNS: NavColumn[] = TEST_PAPER_CLASSES.map((cls) => ({
  label: cls.label,
  href: `/test-papers/${cls.slug}/`,
  links: cls.subjects.map((s) => ({
    label: s.name,
    short: s.name,
    href: `/test-papers/${cls.slug}/${s.slug}/`,
    meta: `${s.totalTests} tests`
  }))
}));

/** Header menu: past papers by region and board. */
export const NAV_PAST_PAPER_REGIONS = REGIONS.map((region) => ({
  name: region.name,
  boards: region.boards.map((b) => ({
    name: b.short,
    href: `/past-papers/${b.slug}/`
  }))
}));

/** Header menu: textbook boards that have verified books. */
export const NAV_TEXTBOOK_BOARDS = TEXTBOOK_BOARDS.map((board) => ({
  name: board.shortName,
  href: `/textbooks/${board.slug}/`,
  count: VERIFIED_BOOKS.filter((b) => b.boardSlug === board.slug).length
})).filter((b) => b.count > 0);

/** Header menu: popular tools. */
export const NAV_TOOLS = TOOLS.filter((t) => t.popular).map((t) => ({
  name: t.name,
  href: `/tools/${t.slug}/`
}));

/** Flat hub links for the sidebar search. */
export const NAV_QUICK_LINKS: NavLink[] = [
  { label: 'Chapter Notes', short: 'Notes', href: '/notes/' },
  { label: 'Past Papers', short: 'Past Papers', href: '/past-papers/' },
  { label: 'Textbooks', short: 'Textbooks', href: '/textbooks/' },
  { label: 'Pairing Schemes', short: 'Pairing Schemes', href: '/pairing-schemes/' },
  { label: 'Date Sheets', short: 'Date Sheets', href: '/date-sheets/' },
  { label: 'Test Series', short: 'Test Series', href: '/test-papers/' },
  { label: 'Mock Exams', short: 'Mock Exams', href: '/test-papers/pectaa/' },
  { label: 'Tools & Calculators', short: 'Tools', href: '/tools/' },
  { label: 'Guess Papers', short: 'Guess Papers', href: '/guess-papers/' },
  { label: 'Result Gazettes', short: 'Result Gazettes', href: '/result-gazettes/' },
  { label: 'Updates & News', short: 'Updates', href: '/updates/' },
  { label: 'About Us', short: 'About Us', href: '/about/' }
];

