/**
 * Extra sidebar tree data: all past-paper pages by board, class and subject,
 * and all tools grouped by category. The tree is built from these lists in
 * src/scripts/nav.ts and rendered into /nav-data.json.
 */
import { VERIFIED_PAST_PAPERS } from '@/data/past-papers/registry';
import { REGIONS } from '@/data/past-papers/boards';
import { TOOLS, TOOL_CATEGORIES, CATEGORY_ORDER } from '@/data/tools';
import type { NavLink } from '@/data/navigation';

export interface NavPastPaperLeaf {
  label: string;
  href: string;
}

export interface NavPastPaperClass {
  number: number;
  label: string;
  papers: NavPastPaperLeaf[];
}

export interface NavPastPaperBoard {
  name: string;
  short: string;
  href: string;
  classes: NavPastPaperClass[];
}

export interface NavPastPaperRegion {
  name: string;
  slug: string;
  href: string;
  boards: NavPastPaperBoard[];
}

export interface NavToolGroup {
  name: string;
  tools: NavLink[];
}

/** Every board, class and subject past paper page, for the sidebar. */
export const NAV_PAST_PAPER_TREE: NavPastPaperRegion[] = REGIONS.map((region) => {
  const regionPapers = VERIFIED_PAST_PAPERS.filter((p) => p.region === region.slug);
  const boards: NavPastPaperBoard[] = region.boards.map((board) => {
    const papers = regionPapers.filter((p) => `${p.region}/${p.boardSlug}` === board.slug);
    const classes: NavPastPaperClass[] = [9, 10, 11, 12]
      .map((number) => {
        const inClass: NavPastPaperLeaf[] = papers
          .filter((p) => p.classNumber === number)
          .map((p) => ({ label: p.subjectName, href: p.pagePath }))
          .sort((a, b) => a.label.localeCompare(b.label));
        return { number, label: `Class ${number}`, papers: inClass };
      })
      .filter((c) => c.papers.length > 0);
    return { name: board.name, short: board.short, href: `/past-papers/${board.slug}/`, classes };
  });
  return { name: region.name, slug: region.slug, href: `/past-papers/${region.slug}/`, boards };
});

/** Every tool, grouped by its category. */
export const NAV_TOOL_GROUPS: NavToolGroup[] = CATEGORY_ORDER.map((category) => ({
  name: TOOL_CATEGORIES[category].name,
  tools: TOOLS.filter((t) => t.category === category).map((t) => ({
    label: t.name,
    short: t.shortName ?? t.name,
    href: `/tools/${t.slug}/`
  }))
})).filter((group) => group.tools.length > 0);
