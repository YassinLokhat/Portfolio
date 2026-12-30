// @ts-check
import { defineConfig } from 'astro/config';

// Static site published on GitHub Pages (https://yassinlokhat.com).
// Pages keep their historical URLs (index.html, development.html, fr/…),
// and every internal link stays relative so PR previews under a sub-path keep working.
export default defineConfig({
  site: 'https://yassinlokhat.com',
  build: {
    format: 'preserve',
    // Inlined CSS avoids root-absolute /_astro/ links, which would break under sub-paths.
    inlineStylesheets: 'always',
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
