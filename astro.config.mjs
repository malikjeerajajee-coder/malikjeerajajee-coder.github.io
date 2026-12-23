import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'astro/config';
import path from 'node:path';
import sitemap from '@astrojs/sitemap';
import compress from 'astro-compress';
import robotsTxt from 'astro-robots-txt';
import tailwindcss from '@tailwindcss/vite';


function getBoardsWithVerifiedPapers() {
  const dir = join(process.cwd(), 'src', 'data', 'past-papers', 'subjects');
  const boards = new Set();
  if (!existsSync(dir)) return boards;
  for (const region of readdirSync(dir)) {
    const rpath = join(dir, region);
    try {
      for (const board of readdirSync(rpath)) {
        const bpath = join(rpath, board);
        let files;
        try { files = readdirSync(bpath); } catch { continue; }
        for (const file of files) {
          if (!file.endsWith('.ts') || file.startsWith('_')) continue;
          try {
            const content = readFileSync(join(bpath, file), 'utf8');
            if (content.includes('status: "verified"') || content.includes("status: 'verified'")) {
              boards.add(`/${region}/${board}/`);
              break;
            }
          } catch {}
        }
      }
    } catch {}
  }
  return boards;
}

const boardsWithPapers = getBoardsWithVerifiedPapers();

export default defineConfig({
  site: "https://taleemmarkaz.com",
  integrations: [
    sitemap({
      filter: (page) => {
        try {
          if (page.includes('/404/')) return false;
          const path = new URL(page).pathname;
          const match = path.match(/^\/past-papers\/([^/]+)\/([^/]+)\//);
          if (match) {
            const boardKey = '/' + match[1] + '/' + match[2] + '/';
            return boardsWithPapers.has(boardKey);
          }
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