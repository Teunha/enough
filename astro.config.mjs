import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// SITE och BASE_PATH sätts av publiceringen (se .github/workflows/deploy.yml).
// Lokalt ligger sajten på roten. Med egen domän: SITE=https://enough.earth och BASE_PATH=/.
export default defineConfig({
  site: process.env.SITE ?? 'https://teunha.github.io',
  base: process.env.BASE_PATH ?? '/',
  integrations: [mdx()],
  trailingSlash: 'ignore',
  build: { assets: 'assets' },
});
