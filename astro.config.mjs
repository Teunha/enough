import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Byt "site" till den riktiga adressen när domänen finns (t.ex. https://enough.earth).
export default defineConfig({
  site: 'https://enough.example',
  integrations: [mdx()],
  trailingSlash: 'ignore',
  build: { assets: 'assets' },
});
