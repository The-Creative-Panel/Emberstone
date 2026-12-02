// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// The Emberstone Bakery: the bakery from "Hearth" (a story on The Creative Panel), as its own site.
// Fixed dev port: blog 4321 · author 4322 · admin 4323 · emberstone 4324 · api 8787
export default defineConfig({
  server: { port: 4324 },
  site: 'https://emberstone.joelgreen.studio',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
