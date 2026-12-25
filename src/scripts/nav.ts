/**
 * Client-side navigation: Save My Exams style header menus, sidebar trees and search.
 * All links come from /nav-data.json (built once from the real site content).
 */

interface NavLink {
  label: string;
  short: string;
  href: string;
  meta?: string;
  subject?: string;
}

interface NavSubject {
  name: string;
  slug: string;
  href: string;
  resources: NavLink[];
  pastPapers: NavLink[];
}

interface NavClass {
  number: number;
  slug: string;
  label: string;
  ordinal: string;
  level: string;
  hubHref: string;
  subjects: NavSubject[];
}

interface NavColumn {
  label: string;
  href: string;
  links: NavLink[];
}

interface NavTextbookGrade {
  number: number;
  label: string;
  books: NavLink[];
}

interface NavTextbookBoard {
  name: string;
  shortName: string;
  slug: string;
  href: string;
  count: number;
  grades: NavTextbookGrade[];
}

interface NavPastPaperLeaf {
  label: string;
  href: string;
}

interface NavPastPaperClass {
  number: number;
  label: string;
  papers: NavPastPaperLeaf[];
}

interface NavPastPaperBoard {
  name: string;
  short: string;
  href: string;
  classes: NavPastPaperClass[];
}

interface NavPastPaperRegion {
  name: string;
  slug: string;
  href: string;
  boards: NavPastPaperBoard[];
}

interface NavToolGroup {
  name: string;
  tools: NavLink[];
}

interface NavData {
  classes: NavClass[];
  pairing: NavColumn[];
  testSeries: NavColumn[];
  regions: { name: string; boards: { name: string; href: string }[] }[];
  textbookBoards: { name: string; href: string; count: number }[];
  textbooks: NavTextbookBoard[];
  tools: { name: string; href: string }[];
  quickLinks: NavLink[];
  pastPaperTree: NavPastPaperRegion[];
  toolGroups: NavToolGroup[];
}

const BASE = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';
const link = (href: string) => `${BASE}${href.replace(/^\/+/, '')}`;

const esc = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const chevron = `<svg class="nav-chevron h-3 w-3 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>`;

const cleanPath = (pathname: string) =>
  pathname.replace(BASE.replace(/\/+$/, ''), '').replace(/\/+$/, '') || '/';

const matchesClean = (href: string, clean: string) => {
  const h = href.replace(/\/+$/, '') || '/';
  if (h === '/') return clean === '/';
  return clean === h || clean.startsWith(h + '/');
};

const emptyNavData = (): NavData => ({
  classes: [],
  pairing: [],
  testSeries: [],
  regions: [],
  textbookBoards: [],
  textbooks: [],
  tools: [],
  quickLinks: [],
  pastPaperTree: [],
  toolGroups: []
});

/** Keep only the fields the page can read, even if the file is old or partial. */
function normalizeNavData(raw: Partial<NavData> | null): NavData {
  const base = emptyNavData();
  if (!raw || typeof raw !== 'object') return base;
  const list = <T,>(value: unknown): T[] => (Array.isArray(value) ? (value as T[]) : []);
  return {
    classes: list(raw.classes).filter((c) => c && Array.isArray(c.subjects)).map((c) => ({
      ...c,
      subjects: c.subjects.map((s) => ({
        ...s,
        resources: list(s.resources),
        pastPapers: list(s.pastPapers)
      }))
    })),
    pairing: list(raw.pairing),
    testSeries: list(raw.testSeries),
    regions: list(raw.regions),
    textbookBoards: list(raw.textbookBoards),
    textbooks: list(raw.textbooks),
    tools: list(raw.tools),
    quickLinks: list(raw.quickLinks),
    pastPaperTree: list(raw.pastPaperTree),
    toolGroups: list(raw.toolGroups)
  };
}

async function fetchNavData(): Promise<NavData> {
  let lastError: unknown = new Error('Could not load navigation');
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(`${BASE}nav-data.json`, { cache: 'no-cache' });
      if (!res.ok) throw new Error(`Navigation file returned ${res.status}`);
      const raw = (await res.json()) as Partial<NavData> | null;
      const data = normalizeNavData(raw);
      if (data.classes.length === 0) throw new Error('Navigation file has no classes');
      return data;
    } catch (error) {
      lastError = error;
      if (attempt === 0) await new Promise((resolve) => setTimeout(resolve, 700));
    }
  }
  throw lastError;
}

let dataPromise: Promise<NavData> | null = null;

function loadNavData(): Promise<NavData> {
  if (!dataPromise) {
    dataPromise = fetchNavData().catch((error) => {
      // Do not remember a failure. The next page load can try again.
      dataPromise = null;
      throw error;
    });
  }
  return dataPromise;
}

/* ───────────────────────── Header menus ───────────────────────── */

function panelShell(inner: string) {
  return `<div class="px-5 py-5 sm:px-6">${inner}</div>`;
}

function matchesSubject(s: NavSubject, clean: string) {
  return [...s.resources, ...s.pastPapers].some((r) => matchesClean(r.href, clean));
}

function subjectDetailHtml(cls: NavClass, s: NavSubject, data: NavData) {
  // Extra board textbooks (Punjab is already in s.resources).
  const bookLinks: NavLink[] = [];
  for (const board of data.textbooks ?? []) {
    if (board.slug === 'punjab') continue;
    const grade = board.grades.find((g) => g.number === cls.number);
    if (!grade) continue;
    const books = grade.books.filter((b) => b.subject === s.slug);
    const boardLabel = board.shortName.replace(/\s*Board.*$/, '') || board.shortName;
    for (const b of books) {
      bookLinks.push({ label: `Textbook — ${boardLabel}`, short: b.short, href: b.href, meta: b.meta });
    }
  }
  const resources = [...s.resources, ...bookLinks];

  const resourceItems = resources.length
    ? resources
        .map(
          (r) => `<li>
            <a href="${link(r.href)}" class="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700">
              <span>${esc(r.label)}</span>
              ${r.meta ? `<span class="shrink-0 text-[10px] font-semibold text-slate-400">${esc(r.meta)}</span>` : ''}
            </a>
          </li>`
        )
        .join('')
    : `<li class="text-xs text-slate-500">No resources listed yet.</li>`;

  const paperItems = s.pastPapers.length
    ? `<div class="flex flex-wrap gap-1.5">
        ${s.pastPapers
          .map(
            (p) => `<a href="${link(p.href)}" class="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700">${esc(p.label)}</a>`
          )
          .join('')}
      </div>`
    : `<p class="text-xs text-slate-500">No past papers listed yet.</p>`;

  return `<div class="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h3 class="text-base font-extrabold text-slate-900">${esc(s.name)} <span class="font-semibold text-slate-500">· ${esc(cls.label)}</span></h3>
      <a href="${link(s.href)}" class="text-xs font-bold text-blue-700 hover:underline">Open ${esc(s.name)} →</a>
    </div>
    <div class="mt-4 grid gap-4 md:grid-cols-2">
      <div>
        <p class="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">Study resources</p>
        <ul class="space-y-1">${resourceItems}</ul>
      </div>
      <div>
        <p class="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">Past papers by board</p>
        ${paperItems}
      </div>
    </div>
  </div>`;
}

function renderClassPanel(host: HTMLElement, cls: NavClass, data: NavData, clean: string) {
  const activeIndex = Math.max(0, cls.subjects.findIndex((s) => matchesSubject(s, clean)));
  const list = cls.subjects
    .map(
      (s, i) => `<li>
        <a href="${link(s.href)}" data-subject-index="${i}" class="subject-link flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700">
          <span>${esc(s.name)}</span>
          ${chevron}
        </a>
      </li>`
    )
    .join('');

  host.innerHTML = panelShell(
    `<div class="grid gap-5 lg:grid-cols-[230px_minmax(0,1fr)]">
      <div class="lg:border-r lg:border-slate-200 lg:pr-4">
        <div class="mb-1.5 flex items-baseline justify-between gap-2 px-3">
          <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400">${esc(cls.label)} subjects</p>
          <span class="text-[10px] font-semibold uppercase tracking-wide text-slate-400">${esc(cls.ordinal)}</span>
        </div>
        <ul class="space-y-0.5">${list}</ul>
        <div class="mt-3 space-y-0.5 border-t border-slate-100 px-3 pt-2.5 text-xs font-bold text-blue-700">
          ${cls.hubHref !== '/' ? `<a class="block py-1 hover:underline" href="${link(cls.hubHref)}">${esc(cls.label)} test papers →</a>` : ''}
          <a class="block py-1 hover:underline" href="${link('/past-papers/')}">All past papers →</a>
        </div>
      </div>
      <div data-class-detail class="min-w-0"></div>
    </div>`
  );

  const detail = host.querySelector<HTMLElement>('[data-class-detail]');
  const links = Array.from(host.querySelectorAll<HTMLAnchorElement>('[data-subject-index]'));
  if (!detail) return;

  let current = -1;
  const show = (idx: number) => {
    if (idx === current || !cls.subjects[idx]) return;
    current = idx;
    links.forEach((a, i) => a.classList.toggle('is-active', i === idx));
    detail.innerHTML = subjectDetailHtml(cls, cls.subjects[idx], data);
  };

  links.forEach((a) => {
    const idx = Number(a.dataset.subjectIndex);
    a.addEventListener('mouseenter', () => show(idx));
    a.addEventListener('focus', () => show(idx));
  });
  show(activeIndex);
}

function boardDetailHtml(board: NavTextbookBoard) {
  const grades = board.grades
    .map(
      (g) => `<div>
        <p class="mb-1.5 border-b border-slate-200 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">${esc(g.label)}</p>
        <ul class="space-y-1">
          ${g.books
            .map(
              (b) => `<li><a href="${link(b.href)}" class="block rounded-md px-2 py-1 text-[13px] font-semibold leading-snug text-slate-700 hover:bg-blue-50 hover:text-blue-700">${esc(b.label)}</a></li>`
            )
            .join('')}
        </ul>
      </div>`
    )
    .join('');
  return `<div class="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h3 class="text-base font-extrabold text-slate-900">${esc(board.name)} <span class="font-semibold text-slate-500">· ${board.count} books</span></h3>
      <a href="${link(board.href)}" class="text-xs font-bold text-blue-700 hover:underline">All ${esc(board.shortName)} textbooks →</a>
    </div>
    <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">${grades}</div>
  </div>`;
}

function renderTextbooksPanel(host: HTMLElement, data: NavData, clean: string) {
  const boards = data.textbooks ?? [];
  if (boards.length === 0) {
    host.innerHTML = panelShell(`<p class="text-sm text-slate-500">No textbooks found.</p>`);
    return;
  }

  const activeIndex = Math.max(
    0,
    boards.findIndex((b) => clean === `/textbooks/${b.slug}` || clean.startsWith(`/textbooks/${b.slug}/`))
  );
  const list = boards
    .map(
      (b, i) => `<li>
        <button type="button" data-board-index="${i}" class="board-link flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-700">
          <span>${esc(b.shortName)}</span>
          <span class="text-[10px] font-semibold text-slate-400">${b.count}</span>
        </button>
      </li>`
    )
    .join('');

  host.innerHTML = panelShell(
    `<div class="grid gap-5 lg:grid-cols-[230px_minmax(0,1fr)]">
      <div class="lg:border-r lg:border-slate-200 lg:pr-4">
        <p class="mb-1.5 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">Textbook boards</p>
        <ul class="space-y-0.5">${list}</ul>
        <a href="${link('/textbooks/')}" class="mt-3 block border-t border-slate-100 px-3 pt-2.5 text-xs font-bold text-blue-700 hover:underline">All textbooks →</a>
      </div>
      <div data-board-detail class="min-w-0"></div>
    </div>`
  );

  const detail = host.querySelector<HTMLElement>('[data-board-detail]');
  const buttons = Array.from(host.querySelectorAll<HTMLButtonElement>('[data-board-index]'));
  if (!detail) return;

  let current = -1;
  const show = (idx: number) => {
    if (idx === current || !boards[idx]) return;
    current = idx;
    buttons.forEach((b, i) => b.classList.toggle('is-active', i === idx));
    detail.innerHTML = boardDetailHtml(boards[idx]);
  };

  buttons.forEach((b) => {
    const idx = Number(b.dataset.boardIndex);
    b.addEventListener('mouseenter', () => show(idx));
    b.addEventListener('click', () => show(idx));
    b.addEventListener('focus', () => show(idx));
  });
  show(activeIndex);
}

function renderHeaderPanels(data: NavData) {
  const clean = cleanPath(window.location.pathname);
  const panel = (name: string) => document.querySelector<HTMLElement>(`[data-nav-panel="${name}"]`);

  for (const cls of data.classes) {
    const host = panel(cls.slug);
    if (host) renderClassPanel(host, cls, data, clean);
  }

  const textbooks = panel('textbooks');
  if (textbooks) renderTextbooksPanel(textbooks, data, clean);

  const pastPapers = panel('pastPapers');
  if (pastPapers) {
    const regions = (data.regions ?? [])
      .map(
        (region) => `<div>
          <p class="mb-1.5 border-b border-slate-200 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">${esc(region.name)}</p>
          <ul class="space-y-1">
            ${region.boards
              .map(
                (b) => `<li><a href="${link(b.href)}" class="text-[13px] font-semibold leading-snug text-slate-700 hover:text-blue-700">${esc(b.name)}</a></li>`
              )
              .join('')}
          </ul>
        </div>`
      )
      .join('');
    pastPapers.innerHTML = panelShell(
      `<div class="mb-4 flex flex-wrap items-end justify-between gap-2">
         <div>
           <h2 class="text-base font-extrabold text-slate-900">Past papers by exam board</h2>
           <p class="mt-0.5 text-xs text-slate-500">Pick your board. Open the board page for Class 9, 10, 1st Year and 2nd Year papers.</p>
         </div>
         <a href="${link('/past-papers/')}" class="text-xs font-bold text-blue-700 hover:underline">All past papers →</a>
       </div>
       <div class="grid gap-x-8 gap-y-6 [grid-template-columns:repeat(auto-fill,minmax(190px,1fr))]">${regions}</div>`
    );
  }

  const tools = panel('tools');
  if (tools) {
    const items = (data.tools ?? [])
      .map(
        (t) => `<a href="${link(t.href)}" class="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[13px] font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700">${esc(t.name)}${chevron}</a>`
      )
      .join('');
    tools.innerHTML = panelShell(
      `<div class="mb-4 flex flex-wrap items-end justify-between gap-2">
         <h2 class="text-base font-extrabold text-slate-900">Tools and calculators</h2>
         <a href="${link('/tools/')}" class="text-xs font-bold text-blue-700 hover:underline">All tools &amp; calculators →</a>
       </div>
       <div class="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">${items}</div>`
    );
  }
}

/* ───────────────────────── Sidebar tree ───────────────────────── */

interface TreeNode {
  label: string;
  href?: string;
  meta?: string;
  children?: TreeNode[];
  open?: boolean;
  active?: boolean;
}

interface TreeSection {
  title: string;
  nodes: TreeNode[];
}

const treeChevron = `<svg class="tm-chevron h-3.5 w-3.5 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>`;

const bareHref = (href: string) => href.replace(/\/+$/, '') || '/';

const textbookBoardLabel = (shortName: string) => shortName.replace(/\s*\(.*\)\s*$/, '').trim() || shortName;

/** Textbooks for this subject from boards other than Punjab. */
function subjectTextbookNodes(data: NavData, cls: NavClass, s: NavSubject): TreeNode[] {
  const nodes: TreeNode[] = [];
  for (const board of data.textbooks ?? []) {
    if (board.slug === 'punjab') continue; // The Punjab book is already a subject resource.
    const grade = board.grades.find((g) => g.number === cls.number);
    if (!grade) continue;
    const books = grade.books.filter((b) => b.subject === s.slug);
    if (books.length === 0) continue;
    const boardName = textbookBoardLabel(board.shortName);
    for (const b of books) {
      let label = `Textbook — ${boardName}`;
      if (books.length > 1) {
        let extra = b.label;
        if (extra.toLowerCase().startsWith(s.name.toLowerCase())) extra = extra.slice(s.name.length);
        extra = extra.replace(/^[—–-]\s*/, '').replace(/^[()\s]+|[()\s]+$/g, '').trim();
        if (extra) label = `Textbook — ${boardName} (${extra})`;
      }
      nodes.push({ label, href: b.href });
    }
  }
  return nodes;
}

function buildSidebarSections(data: NavData): TreeSection[] {
  // Classes -> subject -> every resource, textbook and past paper page.
  const classNodes: TreeNode[] = data.classes.map((cls) => {
    const children: TreeNode[] = [];
    if (cls.hubHref !== '/') children.push({ label: `All ${cls.label} test papers`, href: cls.hubHref });
    for (const s of cls.subjects) {
      const subjectChildren: TreeNode[] = s.resources.map((r) => ({ label: r.label, href: r.href, meta: r.meta }));
      subjectChildren.push(...subjectTextbookNodes(data, cls, s));
      if (s.pastPapers.length > 0) {
        subjectChildren.push({
          label: 'Past Papers',
          meta: String(s.pastPapers.length),
          children: s.pastPapers.map((p) => ({
            label: p.label.replace(/\s+Past Papers$/i, ''),
            href: p.href
          }))
        });
      }
      children.push({ label: s.name, children: subjectChildren });
    }
    return { label: cls.label, meta: String(cls.subjects.length), children };
  });

  // Textbooks -> board -> class -> book.
  const textbookNodes: TreeNode[] = [{ label: 'All textbooks', href: '/textbooks/' }];
  for (const board of data.textbooks ?? []) {
    textbookNodes.push({
      label: board.shortName,
      meta: String(board.count),
      children: [
        { label: `All ${board.shortName} textbooks`, href: board.href },
        ...board.grades.map((grade) => ({
          label: grade.label,
          meta: String(grade.books.length),
          children: grade.books.map((b) => ({ label: b.label, href: b.href }))
        }))
      ]
    });
  }

  // Past papers -> region -> board -> class -> subject page.
  const pastPaperNodes: TreeNode[] = [{ label: 'All past papers', href: '/past-papers/' }];
  for (const region of data.pastPaperTree ?? []) {
    const boards: TreeNode[] = [];
    for (const b of region.boards) {
      if (b.classes.length === 0) {
        boards.push({ label: b.short, href: b.href });
        continue;
      }
      boards.push({
        label: b.short,
        children: [
          { label: `All ${b.short} past papers`, href: b.href },
          ...b.classes.map((c) => ({
            label: c.label,
            meta: String(c.papers.length),
            children: c.papers.map((p) => ({ label: p.label, href: p.href }))
          }))
        ]
      });
    }
    pastPaperNodes.push({
      label: region.name,
      children: [{ label: `All ${region.name} past papers`, href: region.href }, ...boards]
    });
  }

  // Test series -> class -> subject page.
  const testNodes: TreeNode[] = [{ label: 'All test papers', href: '/test-papers/' }];
  for (const col of data.testSeries ?? []) {
    testNodes.push({
      label: col.label,
      children: [
        { label: `All ${col.label} test papers`, href: col.href },
        ...col.links.map((l) => ({ label: l.label, href: l.href, meta: l.meta }))
      ]
    });
  }

  // Mock exams -> class -> subject page.
  const mockNodes: TreeNode[] = [{ label: 'All mock exams', href: '/test-papers/pectaa/' }];
  for (const cls of data.classes) {
    const subjects: TreeNode[] = [];
    for (const s of cls.subjects) {
      const mock = s.resources.find((r) => r.label === 'Mock Exams');
      if (mock) subjects.push({ label: s.name, href: mock.href });
    }
    if (subjects.length === 0) continue;
    mockNodes.push({
      label: cls.label,
      meta: String(subjects.length),
      children: [{ label: `All ${cls.label} mock exams`, href: `/test-papers/pectaa/class-${cls.number}/` }, ...subjects]
    });
  }

  // Pairing schemes -> class -> subject page.
  const pairingNodes: TreeNode[] = [{ label: 'All pairing schemes', href: '/pairing-schemes/' }];
  for (const cls of data.classes) {
    const subjects: TreeNode[] = [];
    for (const s of cls.subjects) {
      const scheme = s.resources.find((r) => r.href.startsWith('/pairing-schemes/'));
      if (scheme) subjects.push({ label: s.name, href: scheme.href });
    }
    if (subjects.length === 0) continue;
    pairingNodes.push({ label: cls.label, meta: String(subjects.length), children: subjects });
  }

  // Tools -> category -> tool page.
  const toolNodes: TreeNode[] = [{ label: 'All tools & calculators', href: '/tools/' }];
  for (const group of data.toolGroups ?? []) {
    toolNodes.push({
      label: group.name,
      meta: String(group.tools.length),
      children: group.tools.map((t) => ({ label: t.label, href: t.href }))
    });
  }

  return [
    { title: 'Classes', nodes: classNodes },
    {
      title: 'Boards',
      nodes: [
        { label: 'Textbooks', children: textbookNodes },
        { label: 'Past Papers', children: pastPaperNodes }
      ]
    },
    {
      title: 'Exam Prep',
      nodes: [
        { label: 'Test Series', children: testNodes },
        { label: 'Mock Exams', children: mockNodes },
        { label: 'Pairing Schemes', children: pairingNodes }
      ]
    },
    {
      title: 'More',
      nodes: [
        { label: 'Tools & Calculators', children: toolNodes },
        { label: 'Chapter Notes', href: '/notes/' },
        {
          label: 'Date Sheets',
          children: [
            { label: 'All date sheets', href: '/date-sheets/' },
            { label: 'Punjab Board date sheets', href: '/date-sheets/punjab/' }
          ]
        },
        { label: 'Guess Papers', href: '/guess-papers/' },
        { label: 'Result Gazettes', href: '/result-gazettes/' },
        { label: 'Updates & News', href: '/updates/' },
        { label: 'About Us', href: '/about/' },
        { label: 'Our Authors', href: '/authors/' },
        { label: 'Editorial Policy', href: '/editorial-policy/' },
        { label: 'Contact Us', href: '/contact/' }
      ]
    }
  ];
}

/** Mark the current page link and open every branch that holds it. */
function decorateTree(nodes: TreeNode[], clean: string): boolean {
  let hasActive = false;
  for (const node of nodes) {
    if (node.children && node.children.length > 0) {
      const childActive = decorateTree(node.children, clean);
      node.open = childActive;
      if (childActive) hasActive = true;
    } else if (node.href) {
      node.active = bareHref(node.href) === clean;
      if (node.active) hasActive = true;
    }
  }
  return hasActive;
}

function renderTreeNodes(nodes: TreeNode[], depth: number): string {
  const items = nodes.map((node) => {
    if (node.children && node.children.length > 0) {
      const open = node.open === true;
      return `<li class="tm-node">
        <button type="button" class="tm-row tm-toggle${depth === 0 ? ' tm-top' : ''}" data-tree-toggle aria-expanded="${open}">
          ${treeChevron}
          <span class="tm-label">${esc(node.label)}</span>
          ${node.meta ? `<span class="tm-meta">${esc(node.meta)}</span>` : ''}
        </button>
        <div class="tm-children${open ? '' : ' hidden'}">${renderTreeNodes(node.children, depth + 1)}</div>
      </li>`;
    }
    const active = node.active === true;
    return `<li class="tm-node">
      <a href="${link(node.href ?? '#')}"${active ? ' aria-current="page"' : ''} class="tm-row tm-link${depth === 0 ? ' tm-top' : ''}${active ? ' is-active' : ''}">
        <span class="tm-label">${esc(node.label)}</span>
        ${node.meta ? `<span class="tm-meta">${esc(node.meta)}</span>` : ''}
      </a>
    </li>`;
  });
  return `<ul class="tm-list">${items.join('')}</ul>`;
}

function renderSidebarTree(data: NavData, clean: string) {
  const host = document.getElementById('nav-browse');
  if (!host) return;

  if (host.dataset.treeBound !== 'true') {
    host.dataset.treeBound = 'true';
    host.addEventListener('click', (event) => {
      const target = event.target as HTMLElement | null;
      const button = target?.closest<HTMLButtonElement>('[data-tree-toggle]');
      if (!button || !host.contains(button)) return;
      const wrap = button.nextElementSibling as HTMLElement | null;
      if (!wrap) return;
      const isOpen = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!isOpen));
      wrap.classList.toggle('hidden', isOpen);
    });
  }

  host.innerHTML = buildSidebarSections(data)
    .map((section) => {
      decorateTree(section.nodes, clean);
      return `<div class="tm-section">
        <p class="tm-section-title">${esc(section.title)}</p>
        ${renderTreeNodes(section.nodes, 0)}
      </div>`;
    })
    .join('');

  // Put the current page link near the middle of the sidebar view.
  const active = host.querySelector<HTMLElement>('.is-active');
  if (active) {
    const hostRect = host.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    if (hostRect.height > 0) {
      host.scrollTop += activeRect.top - hostRect.top - hostRect.height / 2 + activeRect.height / 2;
    }
  }
}

/* ───────────────────────── Sidebar search ───────────────────────── */

function initSearch(data: NavData) {
  const input = document.getElementById('nav-search') as HTMLInputElement | null;
  const panel = document.getElementById('nav-search-results');
  const browse = document.getElementById('nav-browse');
  if (!input || !panel || !browse || input.dataset.bound === 'true') return;
  input.dataset.bound = 'true';

  const entries: { label: string; context: string; href: string; keywords: string }[] = [];
  for (const cls of data.classes) {
    for (const s of cls.subjects) {
      const context = `${cls.label} · ${cls.ordinal} · ${s.name}`;
      const keywords = `${cls.label} ${cls.ordinal} ${s.name} ${s.slug.replace(/-/g, ' ')}`;
      for (const r of s.resources) {
        entries.push({ label: `${s.name} – ${r.label}`, context, href: r.href, keywords: `${keywords} ${r.label} ${r.short}` });
      }
      for (const p of s.pastPapers) {
        entries.push({ label: `${s.name} – ${p.label}`, context, href: p.href, keywords: `${keywords} past papers ${p.label} ${p.short}` });
      }
    }
  }
  for (const board of data.textbooks ?? []) {
    for (const grade of board.grades) {
      for (const book of grade.books) {
        entries.push({
          label: `${book.short} — ${board.shortName} ${grade.label}`,
          context: `Textbook · ${board.shortName} · ${grade.label}`,
          href: book.href,
          keywords: `${board.name} ${board.shortName} ${grade.label} class ${grade.number} ${book.short} textbook book ${book.label}`
        });
      }
    }
  }
  for (const region of data.pastPaperTree ?? []) {
    entries.push({
      label: `${region.name} past papers`,
      context: 'Past papers · Region',
      href: region.href,
      keywords: `${region.name} past papers region`
    });
    for (const b of region.boards) {
      entries.push({
        label: `${b.short} past papers`,
        context: `Past papers · ${region.name}`,
        href: b.href,
        keywords: `${b.name} ${b.short} ${region.name} past papers board`
      });
      for (const c of b.classes) {
        for (const p of c.papers) {
          entries.push({
            label: `${p.label} – ${c.label}`,
            context: `Past papers · ${b.short} · ${c.label}`,
            href: p.href,
            keywords: `${p.label} ${b.short} ${b.name} ${c.label} class ${c.number} past paper ${region.name}`
          });
        }
      }
    }
  }
  for (const group of data.toolGroups ?? []) {
    for (const t of group.tools) {
      entries.push({
        label: t.label,
        context: `Tool · ${group.name}`,
        href: t.href,
        keywords: `${t.label} ${t.short} ${group.name} tool calculator`
      });
    }
  }
  for (const q of data.quickLinks) {
    entries.push({ label: q.label, context: 'Hub', href: q.href, keywords: q.label });
  }

  const render = () => {
    const query = input.value.trim().toLowerCase();
    panel.textContent = '';

    if (!query) {
      panel.classList.add('hidden');
      browse.classList.remove('hidden');
      return;
    }

    const tokens = query.split(/\s+/);
    const matches = entries
      .filter((e) => {
        const haystack = `${e.label} ${e.context} ${e.keywords}`.toLowerCase();
        return tokens.every((t) => haystack.includes(t));
      })
      .slice(0, 40);

    browse.classList.add('hidden');
    panel.classList.remove('hidden');

    if (matches.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'px-2 py-3 text-xs text-slate-500';
      empty.textContent = 'No matches. Try a class, subject or paper name.';
      panel.appendChild(empty);
      return;
    }

    const list = document.createElement('ul');
    list.className = 'space-y-0.5';
    for (const entry of matches) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = link(entry.href);
      a.className = 'block rounded-md px-2 py-1.5 hover:bg-blue-50';

      const title = document.createElement('span');
      title.className = 'block text-xs font-semibold text-slate-800';
      title.textContent = entry.label;

      const context = document.createElement('span');
      context.className = 'block text-[10px] font-medium text-slate-400';
      context.textContent = entry.context;

      a.appendChild(title);
      a.appendChild(context);
      li.appendChild(a);
      list.appendChild(li);
    }
    panel.appendChild(list);
  };

  input.addEventListener('input', render);
  input.addEventListener('search', render);
}

/* ───────────────────────── Start ───────────────────────── */

let navRetryTimer: number | undefined;
let navRetryCount = 0;

async function initNavigation() {
  const root = document.documentElement;
  if (root.dataset.navReady === 'true') return;
  root.dataset.navReady = 'true';

  try {
    const data = await loadNavData();
    renderHeaderPanels(data);
    renderSidebarTree(data, cleanPath(window.location.pathname));
    initSearch(data);
    navRetryCount = 0;
  } catch {
    // Keep the plain HTML quick links in the sidebar and try again shortly.
    root.dataset.navReady = '';
    if (navRetryCount < 4) {
      navRetryCount += 1;
      window.clearTimeout(navRetryTimer);
      navRetryTimer = window.setTimeout(() => {
        if (document.visibilityState === 'visible') void initNavigation();
      }, 1200 * navRetryCount);
    }
  }
}

initNavigation();
window.addEventListener('online', () => {
  navRetryCount = 0;
  document.documentElement.dataset.navReady = '';
  void initNavigation();
});
document.addEventListener('astro:page-load', () => {
  document.documentElement.dataset.navReady = '';
  initNavigation();
});
