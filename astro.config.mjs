import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'astro/config';
import path from 'node:path';
import sitemap from '@astrojs/sitemap';
import compress from 'astro-compress';
import robotsTxt from 'astro-robots-txt';
import tailwindcss from '@tailwindcss/vite';


function getVerifiedPastPaperPaths() {
  const dir = join(process.cwd(), 'src', 'data', 'past-papers', 'subjects');
  const paths = new Set();
  if (!existsSync(dir)) return paths;
  const walk = (folder) => {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      const full = join(folder, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (!entry.name.endsWith('.ts') || entry.name.startsWith('_')) continue;
      try {
        const content = readFileSync(full, 'utf8');
        if (!/status["']?\s*:\s*["']verified["']/.test(content)) continue;
        for (const match of content.matchAll(/["']?pagePath["']?\s*:\s*["'](\/past-papers\/[^"']+)["']/g)) {
          paths.add(match[1]);
        }
      } catch {}
    }
  };
  try { walk(dir); } catch {}
  return paths;
}

const verifiedPastPaperPaths = getVerifiedPastPaperPaths();

// Pages that carry noindex (or are utility pages) must stay out of the sitemap.
function getNoindexToolPaths() {
  const paths = new Set();
  try {
    const src = readFileSync(join(process.cwd(), 'src', 'data', 'tools.ts'), 'utf8');
    const blocks = src.split(/\n  \{\n    slug: '/).slice(1);
    for (const block of blocks) {
      const slug = block.slice(0, block.indexOf("'"));
      if (!slug) continue;
      if (/noindex:\s*true/.test(block)) paths.add(`/tools/${slug}/`);
    }
  } catch {}
  return paths;
}

const noindexPaths = new Set([
  '/404/',
  '/past-papers/kpk/malakand/',
  '/past-papers/private/zueb/',
  ...getNoindexToolPaths()
]);

export default defineConfig({
  site: "https://taleemmarkaz.com",
  integrations: [
    sitemap({
      filter: (page) => {
        try {
          if (page.includes('/404/')) return false;
          const path = new URL(page).pathname;
          if (noindexPaths.has(path)) return false;
          const match = path.match(/^\/past-papers\/[^/]+\/[^/]+\/class-[^/]+\/$/);
          if (match) return verifiedPastPaperPaths.has(path);
          return true;
        } catch {
          return true;
        }
      }
    }),
    compress(),
    robotsTxt({
      policy: [
        { userAgent: '*', allow: '/' },
        { userAgent: 'GPTBot', allow: '/' },
        { userAgent: 'OAI-SearchBot', allow: '/' },
        { userAgent: 'ChatGPT-User', allow: '/' },
        { userAgent: 'ClaudeBot', allow: '/' },
        { userAgent: 'Claude-User', allow: '/' },
        { userAgent: 'PerplexityBot', allow: '/' },
        { userAgent: 'Perplexity-User', allow: '/' },
        { userAgent: 'Google-Extended', allow: '/' },
        { userAgent: 'CCBot', allow: '/' }
      ]
    })
  ],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve("./src")
      },
      noExternal: ['astro-seo-schema']
    }
  }
});