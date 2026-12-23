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
  /** Subject slug, used for textbooks so header menus can group them. */
  subject?: string;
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

export interface NavTextbookGrade {
  number: number;
  label: string;
  books: NavLink[];
}

export interface NavTextbookBoard {
  name: string;
  shortName: string;
  slug: string;
  href: string;
  count: number;
  grades: NavTextbookGrade[];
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

/** Sidebar: every textbook board -> class -> book, so each book is one or two clicks away. */
const SUBJECT_WORDS: Record<string, string> = {
  pakistan: 'Pakistan',
  urdu: 'Urdu',
  islamiat: 'Islamiat',
  islamiyat: 'Islamiyat',
  quran: 'Quran',
  tarjuma: 'Tarjuma',
  sindhi: 'Sindhi',
  farsi: 'Farsi',
  arabic: 'Arabic',
  biology: 'Biology',
  chemistry: 'Chemistry',
  physics: 'Physics',
  mathematics: 'Mathematics',
  english: 'English',
  'computer-science': 'Computer Science',
  'general-science': 'General Science',
  'islamic-studies': 'Islamic Studies',
  'tarjama-tul-quran': 'Tarjama-tul-Quran',
  'tarjuma-tul-quran': 'Tarjuma-tul-Quran',
  'health-and-physical-education': 'Health & Physical Education',
  'sehat-o-jismani-taleem': 'Sehat o Jismani Taleem',
  'home-economics': 'Home Economics',
  'principles-of-accounting': 'Principles of Accounting',
  'principles-of-commerce': 'Principles of Commerce',
  'business-maths': 'Business Maths',
  'history-of-pakistan': 'History of Pakistan',
  'history-of-islam': 'History of Islam',
  'islamic-history': 'Islamic History',
  'islamiat-ikhtiari': 'Islamiat Ikhtiari'
};

export const subjectDisplayName = (slug: string): string => {
  const key = slug.toLowerCase();
  if (SUBJECT_WORDS[key]) return SUBJECT_WORDS[key];
  return key
    .split('-')
    .filter(Boolean)
    .map((w) => (SUBJECT_WORDS[w] ?? w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ');
};

export const NAV_TEXTBOOKS: NavTextbookBoard[] = TEXTBOOK_BOARDS.map((board) => {
  const boardBooks = VERIFIED_BOOKS.filter((b) => b.boardSlug === board.slug);
  const grades = [9, 10, 11, 12]
    .map((number) => {
      const gradeBooks = boardBooks.filter((b) => b.gradeNumber === number);
      const subjectCounts = new Map<string, number>();
      const pairCounts = new Map<string, number>();
      for (const b of gradeBooks) {
        subjectCounts.set(b.subjectSlug, (subjectCounts.get(b.subjectSlug) ?? 0) + 1);
        const pair = `${b.subjectSlug}:${b.medium}`;
        pairCounts.set(pair, (pairCounts.get(pair) ?? 0) + 1);
      }
      const books: NavLink[] = gradeBooks
        .map((book) => {
          const subject = subjectDisplayName(book.subjectSlug);
          const sameSubject = subjectCounts.get(book.subjectSlug) ?? 1;
          const samePair = pairCounts.get(`${book.subjectSlug}:${book.medium}`) ?? 1;
          const medium = book.medium.charAt(0).toUpperCase() + book.medium.slice(1);
          const showMedium =
            sameSubject > 1 || (book.medium === 'urdu' && book.subjectSlug !== 'urdu');
          let label = showMedium ? `${subject} (${medium})` : subject;
          if (samePair > 1) {
            // Two books share subject and medium (for example a practical skills book).
            // Add the extra words from the title so the two links are easy to tell apart.
            let extra = book.title.split(/\s+—\s+/)[0].trim();
            if (extra.toLowerCase().startsWith(subject.toLowerCase())) extra = extra.slice(subject.length).trim();
            extra = extra.replace(/\s*\((?:English|Urdu|Sindhi)\s+Medium\)\s*/i, '').trim();
            if (extra) label = `${label} — ${extra}`;
          }
          return {
            label,
            short: subject,
            href: `/textbooks/${board.slug}/${book.slug}/`,
            meta: medium,
            subject: book.subjectSlug
          };
        })
        .sort((a, b) => a.label.localeCompare(b.label));
      return { number, label: `Class ${number}`, books };
    })
    .filter((g) => g.books.length > 0);

  return {
    name: board.shortName,
    shortName: board.shortName,
    slug: board.slug,
    href: `/textbooks/${board.slug}/`,
    count: boardBooks.length,
    grades
  };
}).filter((b) => b.count > 0);

/** Header menu: popular tools. */
export const NAV_TOOLS = TOOLS.filter((t) => t.popular).map((t) => ({
  name: t.name,
  href: `/tools/${t.slug}/`
}));

/* ───────────── Cascading mega menu (Navbar.astro) ───────────── */

/** One resource link (Level 4 of the mega menu). */
export interface MegaMenuResource {
  title: string;
  href: string;
}

/** A subject and its resource links (Level 3). */
export interface MegaMenuSubject {
  title: string;
  slug: string;
  resources: MegaMenuResource[];
}

/** A class and its subjects (Level 2). */
export interface MegaMenuClass {
  title: string;
  slug: string;
  subjects: MegaMenuSubject[];
}

/** A board and its classes (Level 1). */
export interface MegaMenuBoard {
  title: string;
  /** Short label shown in the top bar on medium screens. */
  shortTitle: string;
  /** Safe slug for DOM attributes, e.g. 'punjab-lahore'. */
  slug: string;
  /** Region slug, e.g. 'punjab'. */
  region: string;
  /** Region name used to group boards, e.g. 'Punjab'. */
  regionName: string;
  /** Hub page for all resources of this board. */
  href: string;
  classes: MegaMenuClass[];
}

const MEGA_CLASS_NUMBERS = [9, 10, 11, 12] as const;

/** Region slug -> textbook board slug. Boards without books get an empty string. */
const REGION_TEXTBOOK_BOARD: Record<string, string> = {
  punjab: 'punjab',
  federal: 'federal',
  sindh: 'sindh',
  kpk: 'kpk',
  balochistan: 'balochistan',
  ajk: 'ajk'
};

/**
 * Full board -> class -> subject -> resources menu, built from the same data
 * as the rest of the site so every link points to a real page.
 *
 * Each BISE board (Lahore, Rawalpindi, Gujranwala, ...) is its own entry.
 * A board gets its own past-paper pages, the textbooks of its region, and
 * (for Punjab boards) the shared PECTAA test papers, mock exams and pairing
 * schemes. Subject past-paper links point to the subject page when it exists.
 * Otherwise they point to the board hub on the right class section.
 */
export const MEGA_MENU: MegaMenuBoard[] = REGIONS.flatMap((region) => {
  const textbookBoard = REGION_TEXTBOOK_BOARD[region.slug] ?? '';
  return region.boards.map((board) => {
    const boardSlug = board.slug.split('/')[1] ?? board.slug;
    const boardHref = `/past-papers/${board.slug}/`;

    const classes: MegaMenuClass[] = MEGA_CLASS_NUMBERS.map((number) => {
      const navClass = NAV_CLASSES.find((c) => c.number === number);
      const navSubjects = region.slug === 'punjab' ? navClass?.subjects ?? [] : [];
      const boardBooks = textbookBoard
        ? VERIFIED_BOOKS.filter((b) => b.boardSlug === textbookBoard && b.gradeNumber === number)
        : [];
      const papers = VERIFIED_PAST_PAPERS.filter(
        (p) => p.region === region.slug && p.boardSlug === boardSlug && p.classNumber === number
      );

      // Collect every subject that has a real page. Punjab boards also get the
      // shared PECTAA resources (test papers, mock exams, pairing schemes).
      const slugs = new Set<string>();
      if (region.slug === 'punjab') navSubjects.forEach((s) => slugs.add(s.slug));
      boardBooks.forEach((b) => slugs.add(b.subjectSlug));
      papers.forEach((p) => slugs.add(p.subjectSlug));

      const orderedSlugs = Array.from(slugs).sort((a, b) => {
        if (region.slug === 'punjab') {
          const ia = navSubjects.findIndex((s) => s.slug === a);
          const ib = navSubjects.findIndex((s) => s.slug === b);
          if (ia !== -1 || ib !== -1) {
            if (ia === -1) return 1;
            if (ib === -1) return -1;
            return ia - ib;
          }
        }
        return subjectDisplayName(a).localeCompare(subjectDisplayName(b));
      });

      // Some data files use an alias slug (for example 'islamic-studies' next to
      // 'islamiat'). Keep one subject when two slugs mean the same subject.
      const usedAliases = new Set<string>();
      const subjects: MegaMenuSubject[] = [];
      for (const slug of orderedSlugs) {
        const aliases = aliasesFor(slug);
        if (aliases.some((a) => usedAliases.has(a))) continue;
        aliases.forEach((a) => usedAliases.add(a));

        const navSubject = navSubjects.find((s) => s.slug === slug);
        const subjectBooks = boardBooks.filter((b) => aliases.includes(b.subjectSlug));
        const subjectPapers = papers.filter((p) => aliases.includes(p.subjectSlug));
        const paper = subjectPapers[0];
        const book = subjectBooks[0];
        const title =
          navSubject?.name ?? (book ? subjectDisplayName(book.subjectSlug) : paper?.subjectName ?? subjectDisplayName(slug));

        const resources: MegaMenuResource[] = [];

        // Past papers: the subject page when one exists, otherwise the class
        // section of this board's past-paper hub.
        resources.push({
          title: 'Past Papers',
          href: paper?.pagePath ?? `${boardHref}#class-${number}`
        });

        // Punjab PECTAA resources (test papers, mock exams, pairing scheme).
        if (region.slug === 'punjab' && navSubject) {
          for (const r of navSubject.resources) {
            if (r.label === 'Textbook (Punjab)') continue;
            resources.push({ title: r.label, href: r.href });
          }
        }

        // Verified textbook pages for this board, class and subject.
        const usedBookTitles = new Map<string, number>();
        for (const subjectBook of subjectBooks) {
          const medium = subjectBook.medium.charAt(0).toUpperCase() + subjectBook.medium.slice(1);
          let bookTitle = 'Textbook';
          if (subjectBooks.length > 1) {
            bookTitle = `Textbook (${medium})`;
          }
          const seen = usedBookTitles.get(bookTitle) ?? 0;
          usedBookTitles.set(bookTitle, seen + 1);
          if (seen > 0) {
            const extra = subjectBook.title
              .split(/\s+[—–-]\s+/)
              .slice(1)
              .join(' ')
              .replace(/\s*\((?:English|Urdu|Sindhi)\s+Medium\)\s*/i, '')
              .trim();
            bookTitle = `${bookTitle} — ${extra || `Part ${seen + 1}`}`;
          }
          resources.push({
            title: bookTitle,
            href: `/textbooks/${textbookBoard}/${subjectBook.slug}/`
          });
        }

        if (resources.length > 0) subjects.push({ title, slug, resources });
      }

      return { title: `Class ${number}`, slug: `class-${number}`, subjects };
    }).filter((c) => c.subjects.length > 0);

    return {
      title: board.name,
      shortTitle: board.short,
      slug: board.slug.replace(/\//g, '-'),
      region: region.slug,
      regionName: region.name,
      href: boardHref,
      classes
    };
  });
});

/** Flat hub links for the sidebar search. */
export const NAV_QUICK_LINKS: NavLink[] = [
  { label: 'Tuitions', short: 'Tuitions', href: '/tuitions/' },
  { label: 'Blog', short: 'Blog', href: '/blog/' },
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
