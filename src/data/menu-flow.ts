import { MEGA_MENU } from './navigation';

/**
 * Data for the full-screen Browse menu (Navbar.astro).
 *
 * The same data is embedded in every page as compact JSON, so the menu never
 * needs a network request. It also stays available from /menu-data.json for
 * pages that are already open from an older deploy.
 */
export interface MenuResource {
  title: string;
  href: string;
}

export interface MenuSubject {
  title: string;
  slug: string;
  resources: MenuResource[];
}

export interface MenuBoard {
  title: string;
  slug: string;
  href: string;
  regionName: string;
  subjects: MenuSubject[];
}

export interface MenuClass {
  title: string;
  slug: string;
  boards: MenuBoard[];
}

const CLASS_NUMBERS = [9, 10, 11, 12] as const;

export const MENU_CLASSES: MenuClass[] = CLASS_NUMBERS.map((number) => {
  const classSlug = `class-${number}`;
  const boards = MEGA_MENU.map((board) => {
    const cls = board.classes.find((item) => item.slug === classSlug);
    return {
      title: board.title,
      slug: board.slug,
      href: board.href,
      regionName: board.regionName,
      subjects: cls?.subjects ?? []
    };
  });
  return { title: `Class ${number}`, slug: classSlug, boards };
});

/**
 * Compact form: repeated text (board names, subjects, resource links) is
 * stored once in tables and referenced by number. About 60 KB instead of
 * 300 KB, and about 8 KB after gzip.
 */
export interface CompactMenuData {
  v: 1;
  titles: string[];
  hrefs: string[];
  boards: [string, string, string, string][];
  subjects: [string, string][];
  classes: {
    title: string;
    slug: string;
    boards: [number, [number, [number, number][]][]][];
  }[];
}

export function buildCompactMenu(classes: MenuClass[] = MENU_CLASSES): CompactMenuData {
  const titleIndex = new Map<string, number>();
  const hrefIndex = new Map<string, number>();
  const boardIndex = new Map<string, number>();
  const subjectIndex = new Map<string, number>();
  const titles: string[] = [];
  const hrefs: string[] = [];
  const boards: [string, string, string, string][] = [];
  const subjects: [string, string][] = [];

  const num = (map: Map<string, number>, list: string[], value: string) => {
    let index = map.get(value);
    if (index === undefined) {
      index = list.length;
      list.push(value);
      map.set(value, index);
    }
    return index;
  };

  const compactClasses = classes.map((cls) => ({
    title: cls.title,
    slug: cls.slug,
    boards: cls.boards.map((board) => {
      let bIndex = boardIndex.get(board.slug);
      if (bIndex === undefined) {
        bIndex = boards.length;
        boards.push([board.title, board.slug, board.href, board.regionName]);
        boardIndex.set(board.slug, bIndex);
      }
      const subjectRows = board.subjects.map((subject) => {
        // The same subject slug can have a different title on different boards.
        const subjectKey = `${subject.slug}\u0000${subject.title}`;
        let sIndex = subjectIndex.get(subjectKey);
        if (sIndex === undefined) {
          sIndex = subjects.length;
          subjects.push([subject.slug, subject.title]);
          subjectIndex.set(subjectKey, sIndex);
        }
        const resourceRows = subject.resources.map((resource) => [
          num(titleIndex, titles, resource.title),
          num(hrefIndex, hrefs, resource.href)
        ]);
        return [sIndex, resourceRows] as [number, [number, number][]];
      });
      return [bIndex, subjectRows] as [number, [number, [number, number][]][]];
    })
  }));

  return { v: 1, titles, hrefs, boards, subjects, classes: compactClasses };
}

/** JSON text that is safe inside a <script type="application/json"> tag. */
export function serializeCompactMenu(data: CompactMenuData): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
