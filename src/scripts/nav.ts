/**
 * Client-side navigation: header mega menus, sidebar class tree and search.
 * All links come from /nav-data.json (built once from the real site content).
 */

interface NavLink {
  label: string;
  short: string;
  href: string;
  meta?: string;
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

interface NavData {
  classes: NavClass[];
  pairing: NavColumn[];
  testSeries: NavColumn[];
  regions: { name: string; boards: { name: string; href: string }[] }[];
  textbookBoards: { name: string; href: string; count: number }[];
  tools: { name: string; href: string }[];
  quickLinks: NavLink[];
}

const BASE = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';
const link = (href: string) => `${BASE}${href.replace(/^\/+/, '')}`;

const esc = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

let dataPromise: Promise<NavData> | null = null;

function loadNavData(): Promise<NavData> {
  if (!dataPromise) {
    dataPromise = fetch(`${BASE}nav-data.json`)
      .then((res) => res.json() as Promise<NavData>)
      .catch(() => ({
        classes: [],
        pairing: [],
        testSeries: [],
        regions: [],
        textbookBoards: [],
        tools: [],
        quickLinks: []
      }));
  }
  return dataPromise;
}

/* ───────────────────────── Header mega menus ───────────────────────── */

function panelShell(inner: string) {
  return `<div class="mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">${inner}</div>`;
}

function renderHeaderPanels(data: NavData) {
  const panel = (name: string) => document.querySelector<HTMLElement>(`[data-nav-panel="${name}"]`);

  const classes = panel('classes');
  if (classes) {
    const columns = data.classes
      .map((cls) => {
        const heading =
          cls.hubHref !== '/'
            ? `<a href="${link(cls.hubHref)}" class="text-sm font-extrabold text-slate-900 hover:text-blue-700">${esc(cls.label)}</a>`
            : `<span class="text-sm font-extrabold text-slate-900">${esc(cls.label)}</span>`;
        const subjects = cls.subjects
          .map(
            (s) => `<li>
              <a href="${link(s.href)}" class="text-[13px] font-semibold leading-tight text-slate-800 hover:text-blue-700">${esc(s.name)}</a>
              <div class="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-medium leading-tight text-slate-500">
                ${s.resources.map((r) => `<a href="${link(r.href)}" class="hover:text-blue-700 hover:underline">${esc(r.short)}</a>`).join('')}
                ${s.pastPapers.map((p) => `<a href="${link(p.href)}" class="hover:text-blue-700 hover:underline">${esc(p.short)}</a>`).join('')}
              </div>
            </li>`
          )
          .join('');
        return `<div>
          <div class="mb-2 flex items-baseline justify-between gap-2 border-b border-slate-200 pb-1.5">
            ${heading}
            <span class="text-[10px] font-semibold uppercase tracking-wide text-slate-400">${esc(cls.ordinal)}</span>
          </div>
          <ul class="space-y-2.5">${subjects}</ul>
        </div>`;
      })
      .join('');
    classes.innerHTML = panelShell(
      `<h2 class="mb-5 pr-12 text-lg font-extrabold text-slate-900">Choose your class and subject</h2>
       <div class="grid gap-x-8 gap-y-8 [grid-template-columns:repeat(auto-fill,minmax(200px,1fr))]">${columns}</div>
       <p class="mt-6 border-t border-slate-100 pt-3 text-xs text-slate-500">
         Pick a subject, then open its tests, mock exams, pairing scheme, textbook or past papers.
         <span class="font-semibold text-slate-600">Class 11 and 12 test papers are coming soon.</span>
       </p>`
    );
  }

  const pastPapers = panel('pastPapers');
  if (pastPapers) {
    const regions = data.regions
      .map(
        (region) => `<div>
          <p class="mb-1.5 border-b border-slate-200 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">${esc(region.name)}</p>
          <ul class="space-y-1">
            ${region.boards.map((b) => `<li><a href="${link(b.href)}" class="text-sm font-semibold text-slate-700 hover:text-blue-700">${esc(b.name)}</a></li>`).join('')}
          </ul>
        </div>`
      )
      .join('');
    pastPapers.innerHTML = panelShell(
      `<h2 class="mb-5 pr-12 text-lg font-extrabold text-slate-900">Past papers by board</h2>
       <div class="grid gap-x-8 gap-y-6 [grid-template-columns:repeat(auto-fill,minmax(190px,1fr))]">${regions}</div>
       <a href="${link('/past-papers/')}" class="mt-6 inline-flex items-center gap-1 border-t border-slate-100 pt-3 text-xs font-bold text-blue-700 hover:text-blue-800">All past papers by board →</a>`
    );
  }

  const textbooks = panel('textbooks');
  if (textbooks) {
    const boards = data.textbookBoards
      .map(
        (b) => `<a href="${link(b.href)}" class="block rounded-lg border border-slate-200 px-4 py-3 hover:border-blue-300 hover:bg-blue-50/40">
          <span class="block text-sm font-bold text-slate-800">${esc(b.name)}</span>
          <span class="block text-xs text-slate-500">${b.count} verified books · Classes 9–12</span>
        </a>`
      )
      .join('');
    textbooks.innerHTML = panelShell(
      `<h2 class="mb-5 pr-12 text-lg font-extrabold text-slate-900">Textbooks by board</h2>
       <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">${boards}</div>
       <a href="${link('/textbooks/')}" class="mt-6 inline-flex items-center gap-1 border-t border-slate-100 pt-3 text-xs font-bold text-blue-700 hover:text-blue-800">All textbooks →</a>`
    );
  }

  const pairing = panel('pairing');
  if (pairing) {
    const columns = data.pairing
      .map(
        (col) => `<div>
          <p class="mb-1.5 border-b border-slate-200 pb-1 text-base font-extrabold text-slate-900">${esc(col.label)}</p>
          <ul class="space-y-1">
            ${col.links.map((l) => `<li><a href="${link(l.href)}" class="text-sm font-semibold text-slate-700 hover:text-blue-700">${esc(l.label)}</a></li>`).join('')}
          </ul>
        </div>`
      )
      .join('');
    pairing.innerHTML = panelShell(
      `<h2 class="mb-5 pr-12 text-lg font-extrabold text-slate-900">Pairing schemes</h2>
       <div class="grid gap-x-8 gap-y-6 [grid-template-columns:repeat(auto-fill,minmax(160px,1fr))]">${columns}</div>
       <p class="mt-6 border-t border-slate-100 pt-3 text-xs text-slate-500">Punjab Board (PECTAA) only.</p>`
    );
  }

  const testSeries = panel('testSeries');
  if (testSeries) {
    const columns = data.testSeries
      .map(
        (col) => `<div>
          <a href="${link(col.href)}" class="mb-1.5 block border-b border-slate-200 pb-1 text-base font-extrabold text-slate-900 hover:text-blue-700">${esc(col.label)} Test Papers</a>
          <ul class="space-y-1">
            ${col.links
              .map(
                (l) => `<li class="flex items-center justify-between gap-2">
                  <a href="${link(l.href)}" class="text-sm font-semibold text-slate-700 hover:text-blue-700">${esc(l.label)}</a>
                  <span class="text-[10px] font-semibold text-slate-400">${esc(l.meta ?? '')}</span>
                </li>`
              )
              .join('')}
          </ul>
        </div>`
      )
      .join('');
    testSeries.innerHTML = panelShell(
      `<h2 class="mb-5 pr-12 text-lg font-extrabold text-slate-900">Test papers</h2>
       <div class="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">${columns}</div>
       <div class="mt-6 flex flex-wrap gap-x-4 gap-y-1 border-t border-slate-100 pt-3 text-xs font-bold text-blue-700">
         <a href="${link('/test-papers/')}" class="hover:text-blue-800">Test Series hub →</a>
         <a href="${link('/test-papers/pectaa/')}" class="hover:text-blue-800">Mock Exams hub →</a>
       </div>`
    );
  }

  const tools = panel('tools');
  if (tools) {
    const items = data.tools
      .map((t) => `<a href="${link(t.href)}" class="text-[13px] font-semibold text-slate-700 hover:text-blue-700">${esc(t.name)}</a>`)
      .join('');
    tools.innerHTML = panelShell(
      `<h2 class="mb-5 pr-12 text-lg font-extrabold text-slate-900">Tools and calculators</h2>
       <div class="grid gap-x-6 gap-y-2 sm:grid-cols-3 lg:grid-cols-4">${items}</div>
       <a href="${link('/tools/')}" class="mt-6 inline-flex items-center gap-1 border-t border-slate-100 pt-3 text-xs font-bold text-blue-700 hover:text-blue-800">All tools &amp; calculators →</a>`
    );
  }
}

/* ───────────────────────── Sidebar tree ───────────────────────── */

const chevron = `<svg class="nav-chevron h-3 w-3 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>`;

function renderSidebarTree(data: NavData, pathname: string) {
  const tree = document.querySelector<HTMLElement>('[data-nav-tree]');
  if (!tree) return;

  const clean = pathname.replace(/\/+$/, '') || '/';
  const isActive = (href: string) => {
    const h = (href.replace(/\/+$/, '') || '/').replace(BASE.replace(/\/+$/, ''), '') || '/';
    if (h === '/') return clean === '/';
    return clean === h || clean.startsWith(h + '/');
  };

  let activeClass = '';
  let activeSubject = '';
  for (const cls of data.classes) {
    for (const s of cls.subjects) {
      const hrefs = [...s.resources, ...s.pastPapers].map((r) => r.href.replace(/\/+$/, ''));
      if (hrefs.includes(clean)) {
        activeClass = cls.slug;
        activeSubject = `${cls.slug}:${s.slug}`;
      }
    }
    if (clean === `/test-papers/${cls.slug}`) activeClass = cls.slug;
  }

  tree.innerHTML = data.classes
    .map((cls) => {
      const clsOpen = activeClass === cls.slug;
      const subjects = cls.subjects
        .map((s) => {
          const subOpen = activeSubject === `${cls.slug}:${s.slug}`;
          const resources = s.resources
            .map((r) => {
              const active = isActive(r.href);
              return `<li>
                <a href="${link(r.href)}"${active ? ' aria-current="page"' : ''} class="flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-xs font-medium transition-colors ${active ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-blue-700'}">
                  <span>${esc(r.label)}</span>
                  ${r.meta ? `<span class="shrink-0 text-[10px] font-semibold text-slate-400">${esc(r.meta)}</span>` : ''}
                </a>
              </li>`;
            })
            .join('');

          const past =
            s.pastPapers.length > 0
              ? `<li class="pt-1">
                  <p class="px-2 pb-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">Past Papers</p>
                  <ul class="space-y-0.5">
                    ${s.pastPapers
                      .map((p) => {
                        const active = isActive(p.href);
                        return `<li><a href="${link(p.href)}"${active ? ' aria-current="page"' : ''} class="block rounded-md px-2 py-1.5 text-xs font-medium transition-colors ${active ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-blue-700'}">${esc(p.label)}</a></li>`;
                      })
                      .join('')}
                  </ul>
                </li>`
              : '';

          return `<details class="nav-group"${subOpen ? ' open' : ''}>
            <summary class="nav-summary flex cursor-pointer list-none items-center gap-1.5 rounded-md px-2 py-2 text-[13px] font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700">
              ${chevron}
              <span class="flex-grow">${esc(s.name)}</span>
            </summary>
            <ul class="ml-[7px] mb-1 space-y-0.5 border-l border-slate-200 pl-2.5">${resources}${past}</ul>
          </details>`;
        })
        .join('');

      return `<details class="nav-group overflow-hidden rounded-lg border border-slate-200 bg-white"${clsOpen ? ' open' : ''}>
        <summary class="nav-summary flex cursor-pointer list-none items-center gap-2 px-2.5 py-2 hover:bg-slate-50">
          <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[11px] font-extrabold text-blue-700">${cls.number}</span>
          <span class="flex-grow text-sm font-bold text-slate-900">${esc(cls.label)}</span>
          <span class="text-[10px] font-semibold uppercase tracking-wide text-slate-400">${esc(cls.ordinal)}</span>
          <svg class="nav-chevron h-3.5 w-3.5 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
        </summary>
        <div class="space-y-0.5 border-t border-slate-100 px-1.5 pb-2 pt-1.5">${subjects}</div>
      </details>`;
    })
    .join('');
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

async function initNavigation() {
  const root = document.documentElement;
  if (root.dataset.navReady === 'true') return;
  root.dataset.navReady = 'true';

  const data = await loadNavData();
  renderHeaderPanels(data);
  renderSidebarTree(data, window.location.pathname);
  initSearch(data);
}

initNavigation();
document.addEventListener('astro:page-load', () => {
  document.documentElement.dataset.navReady = '';
  initNavigation();
});
