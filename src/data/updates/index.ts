import type { Update, UpdateCategory } from './types';

export const UPDATES: Update[] = [
  {
    slug: 'pakistan-falling-behind-in-science',
    date: '2026-12-25',
    category: 'blog',
    title: 'New article: Why Pakistan Is Falling Behind in Science',
    description: 'Five reasons our education system fails young minds: fame over knowledge, weak basics, memorisation-based exams, low teacher pay and tiny research funding. Includes 7 practical fixes.',
    link: '/blog/pakistan-falling-behind-in-science/',
    tags: ['Science', 'Education', 'Research', 'Blog'],
    important: true,
  },
  {
    slug: 'tuitions-launched',
    date: '2026-12-23',
    category: 'site',
    title: 'Online Tuition launched — Class 3 to 12, Matric & Inter',
    description: 'Small-batch live online tuition for Class 3 to 12. Class 3–8: PKR 5,000 per month for any 3 subjects. Class 9–12: PKR 5,000 per subject per month. 3 to 4 classes a week.',
    link: '/tuitions/',
    tags: ['Tuitions', 'Matric', 'Inter'],
    important: true,
  },
  {
    slug: 'matric-exam-preparation-pakistan-2027',
    date: '2026-12-23',
    category: 'blog',
    title: 'New article: Matric Exam Preparation in Pakistan 2027',
    description: 'A complete study plan for Class 9 and 10: subject strategy, past papers, online resources, pairing schemes, timetable and exam tips.',
    link: '/blog/matric-exam-preparation-pakistan-2027/',
    tags: ['Matric', 'Class 9', 'Class 10', 'Study Guide'],
    important: true,
  },
  {
    slug: 'blog-launched',
    date: '2026-12-23',
    category: 'blog',
    title: 'TaleemMarkaz Blog is live — study guides and exam tips',
    description: 'A new blog with practical, board-aware articles for Pakistani Matric and Intermediate students. Start with our full Matric 2027 preparation guide.',
    link: '/blog/',
    tags: ['Blog', 'Study Guide'],
    important: true,
  },
  {
    slug: 'bahawalpur-past-papers',
    date: '2026-12-17',
    category: 'content',
    title: 'Bahawalpur Board past papers added — 83 subjects',
    description: 'Complete past-paper archive for BISE Bahawalpur across Classes 9, 10, 11 and 12, with paper pattern, timing, and download links.',
    link: '/past-papers/punjab/bahawalpur/',
    important: true,
  },
  {
    slug: 'fbise-past-papers',
    date: '2026-12-17',
    category: 'content',
    title: 'Federal Board (FBISE) past papers added — 55 subjects',
    description: 'FBISE past papers for Classes 9, 10, 11 and 12, including SLO-based paper pattern and PBA notes.',
    link: '/past-papers/federal/fbise/',
    important: true,
  },
  {
    slug: 'rawalpindi-class-10-english',
    date: '2026-12-16',
    category: 'content',
    title: 'BISE Rawalpindi Class 10 English past papers added',
    description: 'First subject-level past-paper page live — with paper pattern, timing, and download links for the 2026 session.',
    link: '/past-papers/punjab/rawalpindi/class-10-english/',
    important: true,
  },
  {
    slug: '189-textbooks-verified',
    date: '2026-12-05',
    category: 'content',
    title: '189 textbook pages verified and live',
    description: 'Punjab, Federal, Sindh, KPK and Balochistan textbooks published with verified chapter lists, study guidance and FAQs.',
    link: '/textbooks/',
    important: true,
  },
  {
    slug: 'pairing-schemes-2027-all-classes',
    date: '2026-12-18',
    category: 'content',
    title: 'Pairing schemes 2027 published for Classes 9 to 12',
    description: 'Subject-wise paper patterns, MCQ distribution, short and long question pairing, deleted topics and smart syllabus for all Punjab Board subjects.',
    link: '/pairing-schemes/',
    important: true,
  },
  {
    slug: 'smart-syllabus-2027-announced',
    date: '2026-12-10',
    category: 'news',
    title: 'PECTAA announces Smart Syllabus (ALP) 2027 for Grades 9 to 12',
    description: 'Deleted topics, excluded exercise questions and accelerated learning program details for all subjects, notified by PECTAA.',
    link: '/pairing-schemes/',
    important: true,
  },
  {
    slug: 'model-papers-2027-available',
    date: '2026-12-08',
    category: 'content',
    title: 'Official model papers 2027 now available',
    description: 'PECTAA model papers for Class 9, 10, 11 and 12 with full objective and subjective sections aligned to the 2027 paper pattern.',
    link: '/pairing-schemes/',
    important: true,
  },
  {
    slug: 'date-sheets-2027-punjab',
    date: '2026-12-01',
    category: 'news',
    title: 'Punjab Board date sheets 2027 for Class 9 and 10',
    description: 'Official examination schedules for the 2027 annual exams across all nine Punjab BISE boards.',
    link: '/date-sheets/',
    important: true,
  },
  {
    slug: 'gpa-calculator-pakistani-universities',
    date: '2026-11-28',
    category: 'site',
    title: 'GPA calculator with Pakistani university scales added',
    description: 'Calculate GPA and CGPA using scales for LUMS, NUST, FAST, COMSATS, UET and other Pakistani universities.',
    link: '/tools/gpa-calculator/',
    important: false,
  },
  {
    slug: 'typing-speed-test-updated',
    date: '2026-11-25',
    category: 'site',
    title: 'Typing speed test tool improved',
    description: 'New typing speed test with WPM, accuracy and error tracking for students.',
    link: '/tools/typing-speed-test/',
    important: false,
  },
  {
    slug: 'pbcc-2027-schedule',
    date: '2026-12-21',
    category: 'news',
    title: 'Punjab Board (PBCC) fixes 2027 Class 10 exam start date',
    description: 'SSC Part-II (Class 10) annual exams begin 16 March 2027 across all nine Punjab boards. Result expected 20 July 2027.',
    link: '/date-sheets/punjab/',
    important: true,
  },
  {
    slug: 'admission-forms-deadline',
    date: '2026-12-20',
    category: 'news',
    title: 'Punjab Board admission form deadlines 2027',
    description: 'Single fee until 11 December 2026, double fee 12 to 28 December 2026, triple fee 29 December 2026 to 11 January 2027.',
    link: '/date-sheets/punjab/',
    important: true,
  },
  {
    slug: 'class-9-date-not-announced',
    date: '2026-12-19',
    category: 'news',
    title: 'Class 9 (SSC Part-I) 2027 exam date not yet announced',
    description: 'The PBCC notification only fixes the Class 10 start date. Class 9 and intermediate schedules are still awaited.',
    link: '/date-sheets/',
    important: true,
  },
  {
    slug: 'balochistan-winter-exams',
    date: '2026-12-15',
    category: 'news',
    title: 'Balochistan Board winter matric exams 2027',
    description: 'BBISE Quetta holds annual matric exams in the winter zone. Papers reported to run in December 2026.',
    link: '/date-sheets/',
    important: false,
  },
  {
    slug: 'fecta-past-papers',
    date: '2026-12-12',
    category: 'content',
    title: 'Punjab pairing schemes now cover all subjects',
    description: 'Class 9 to 12 pairing schemes with paper patterns, MCQ distribution and deleted topics are live.',
    link: '/pairing-schemes/',
    important: true,
  },
];

export const CATEGORY_LABELS: Record<UpdateCategory, string> = {
  site: 'Site Update',
  content: 'New Content',
  news: 'Exam News',
  correction: 'Correction',
  blog: 'Blog',
};

export const CATEGORY_COLORS: Record<UpdateCategory, { bg: string; text: string; border: string }> = {
  site:       { bg: 'bg-blue-50',    text: 'text-blue-700',    border: 'border-blue-200' },
  content:    { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  news:       { bg: 'bg-amber-50',   text: 'text-amber-700',   border: 'border-amber-200' },
  correction: { bg: 'bg-red-50',     text: 'text-red-700',     border: 'border-red-200' },
  blog:       { bg: 'bg-purple-50',  text: 'text-purple-700',  border: 'border-purple-200' },
};

export const SORTED_UPDATES: Update[] = [...UPDATES].sort((a, b) =>
  b.date.localeCompare(a.date)
);

export const IMPORTANT_UPDATES: Update[] = SORTED_UPDATES.filter((u) => u.important);

export function groupUpdatesByMonth(updates: Update[]): Array<{
  key: string;
  label: string;
  items: Update[];
}> {
  const groups = new Map<string, Update[]>();
  for (const u of updates) {
    const d = new Date(u.date);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(u);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([key, items]) => {
      const [year, month] = key.split('-');
      const d = new Date(Number(year), Number(month) - 1, 1);
      return {
        key,
        label: d.toLocaleString('en-US', { month: 'long', year: 'numeric' }),
        items,
      };
    });
}