import { defineConfig } from 'astro/config';
import path from 'node:path';
import sitemap from '@astrojs/sitemap';
import compress from 'astro-compress';
import robotsTxt from 'astro-robots-txt';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: "https://taleemmarkaz.com",
  integrations: [
    sitemap(),
    compress(),
    robotsTxt()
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