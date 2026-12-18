import type { Update, UpdateCategory } from './types';

export const UPDATES: Update[] = [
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
];

export const CATEGORY_LABELS: Record<UpdateCategory, string> = {
  site: 'Site Update',
  content: 'New Content',
  news: 'Exam News',
  correction: 'Correction',
};

export const CATEGORY_COLORS: Record<UpdateCategory, { bg: string; text: string; border: string }> = {
  site:       { bg: 'bg-blue-50',    text: 'text-blue-700',    border: 'border-blue-200' },
  content:    { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  news:       { bg: 'bg-amber-50',   text: 'text-amber-700',   border: 'border-amber-200' },
  correction: { bg: 'bg-red-50',     text: 'text-red-700',     border: 'border-red-200' },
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