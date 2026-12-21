export type TPGroup = 'Science' | 'Compulsory';

export interface TPTest {
  /** Number or label printed on the test: "01", "H", "F", "T". */
  no: string;
  title: string;
  marks: number;
  /** Paper breakdown, when the source lists it. */
  breakdown?: string;
  pages?: number;
  /** PDF file name on the source host. */
  file: string;
}

export interface TPSection {
  id: string;
  title: string;
  note: string;
  tests: TPTest[];
}

export interface TPSubject {
  slug: string;
  name: string;
  /** Name printed on the PECTAA item bank, when it differs. */
  itemBankName?: string;
  group: TPGroup;
  intro: string;
  totalTests: number;
  chapterTestCount: number;
  paperCount: number;
  pages: number;
  completePages: number;
  completeSize: string;
  sections: TPSection[];
  topics?: { title: string; text: string }[];
  practice?: string[];
  comparison: {
    text: string;
    table?: { q: string; what: string; marks: string }[];
  };
  plan: string[];
  check: string;
  tips?: string[];
  faqs?: { q: string; a: string }[];
  /** Link overrides, when the board page uses a different slug. */
  pairingUrl?: string;
  /** Set to null when the subject has no textbook page on TaleemMarkaz. */
  textbookUrl?: string | null;
  mockUrl?: string;
}

export interface TPClass {
  /** Grade number: 9, 10, and later 11 and 12. */
  number: number;
  /** URL segment: class-9, class-10. */
  slug: string;
  /** Short label: "Class 9". */
  label: string;
  /** Exam-style label: "9th Class". */
  ordinal: string;
  /** Grade label used in source notes: "Grade 9". */
  gradeLabel: string;
  /** School level: "SSC Part I". */
  level: string;
  /** PDF folder and version on the source host. */
  sourceBase: string;
  sourcePage: string;
  pdfVersion: string;
  updated: string;
  updatedLabel: string;
  subjects: TPSubject[];
  /** Extra FAQ rows for the class hub. */
  faqs?: { q: string; a: string }[];
  /** Class hub intro line shown in the hero. */
  heroNote: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Chapter-wise and two-chapter tests. File is test-NN.pdf. */
export function testsFrom(
  items: Array<[number, string, number?, string?, number?]>
): TPTest[] {
  return items.map(([n, title, marks = 30, breakdown, pages]) => ({
    no: pad(n),
    title,
    marks,
    breakdown,
    pages,
    file: `test-${pad(n)}.pdf`
  }));
}

/** Half-book, full-book and term papers with their own file name. */
export function named(
  no: string,
  title: string,
  marks: number,
  breakdown: string | undefined,
  pages: number,
  file: string
): TPTest {
  return { no, title, marks, breakdown, pages, file };
}

export function classUrl(classSlug: string): string {
  return `/test-papers/${classSlug}/`;
}

export function subjectUrl(classSlug: string, subjectSlug: string): string {
  return `/test-papers/${classSlug}/${subjectSlug}/`;
}

export function testPdfUrl(cls: TPClass, subjectSlug: string, file: string): string {
  return `${cls.sourceBase}${subjectSlug}/${file}?v=${cls.pdfVersion}`;
}

export function completePdfUrl(cls: TPClass, subjectSlug: string): string {
  return `${cls.sourceBase}${subjectSlug}/complete.pdf?v=${cls.pdfVersion}`;
}

export function subjectSourcePage(cls: TPClass, subjectSlug: string): string {
  return `${cls.sourcePage}${subjectSlug}`;
}

export function subjectDisplayName(s: TPSubject): string {
  return s.itemBankName ?? s.name;
}

export function pairingUrl(cls: TPClass, s: TPSubject): string {
  return s.pairingUrl ?? `/pairing-schemes/class-${cls.number}-${s.slug}/`;
}

export function textbookUrl(cls: TPClass, s: TPSubject): string | null {
  if (s.textbookUrl === null) return null;
  return s.textbookUrl ?? `/textbooks/punjab/class-${cls.number}-${s.slug}/`;
}

export function mockUrl(cls: TPClass, s: TPSubject): string {
  return s.mockUrl ?? `/test-papers/pectaa/class-${cls.number}/${s.slug}/`;
}

export function getGroup(cls: TPClass, group: TPGroup): TPSubject[] {
  return cls.subjects.filter((s) => s.group === group);
}

export interface TPTotals {
  tests: number;
  subjects: number;
  chapterTests: number;
  papers: number;
  pages: number;
}

export function classTotals(cls: TPClass): TPTotals {
  return {
    tests: cls.subjects.reduce((n, s) => n + s.totalTests, 0),
    subjects: cls.subjects.length,
    chapterTests: cls.subjects.reduce((n, s) => n + s.chapterTestCount, 0),
    papers: cls.subjects.reduce((n, s) => n + s.paperCount, 0),
    pages: cls.subjects.reduce((n, s) => n + s.pages, 0)
  };
}

/** Common FAQs shared by every class hub and subject page. */
export function tpFaqs(cls: TPClass): { q: string; a: string }[] {
  return [
    {
      q: `Are these the official PECTAA tests for ${cls.ordinal}?`,
      a: `Yes. The questions come from the PECTAA Student Preparation Item Bank, ${cls.gradeLabel}, aligned with the Smart Syllabus (ALP) 2026-27. Each test is cut from the PECTAA file without changing its questions.`
    },
    {
      q: 'Will the same questions come in the board exam?',
      a: 'No one can promise that. The tests follow the Smart Syllabus and the board pattern. They show the kind of questions to expect and where you are weak.'
    },
    {
      q: 'Are answers or solutions given?',
      a: 'No. The tests have questions only. Check your answers from the textbook or with your teacher.'
    },
    {
      q: 'Which test should I take first?',
      a: 'Take the chapter test of each chapter as soon as you finish it in class. Leave the half-book and full-book papers for the weeks before the exam.'
    },
    {
      q: 'Can I print these tests for my class?',
      a: 'Yes, for study and teaching. Please share the link to this page rather than uploading the files elsewhere.'
    }
  ];
}

export function tpSources(cls: TPClass): { label: string; url: string; verifiedOn: string }[] {
  return [
    {
      label: 'PECTAA – Punjab Education, Curriculum, Training and Assessment Authority',
      url: 'https://pectaa.edu.pk/curriculum-compliance/',
      verifiedOn: cls.updated
    },
    {
      label: `Waqas Nawaz Notes – ${cls.ordinal} PECTAA test papers (single-test PDFs)`,
      url: cls.sourcePage,
      verifiedOn: cls.updated
    }
  ];
}
