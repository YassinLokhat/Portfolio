Site url : https://yassinlokhat.github.io/Portfolio/

Static site built with [Astro](https://astro.build/), in English and French.

## Run locally

Requires Node.js 22.23.4 or later.

```bash
npm install
npm run dev      # dev server on http://localhost:4321/ (or run_http_server.bat on Windows)
npm run build    # static site in dist/
npm run preview  # serves dist/ to check the build
```

## Structure

| Path | Content |
| --- | --- |
| `src/pages/` | English pages; `src/pages/fr/` holds the French ones. Each page keeps its URL (`index.html`, `development.html`, `fr/…`). |
| `src/layouts/BaseLayout.astro` | Page frame shared by every page: search and social tags, language alternates, fonts, scroll animations. |
| `src/components/site/` | Blocks shared by every page: navigation, footer, page header, section title, photo gallery with its viewer. |
| `src/components/home/` | Sections of the homepage, shared by both languages. |
| `src/components/pages/` | Development, Origami and Ginger beer pages, shared by both languages. |
| `src/i18n/` | Text in English and French: `ui.ts` for the text shared by every page, then one file per page (`home.ts`, `development.ts`, `origami.ts`, `gingerbeer.ts`). |
| `src/data/*.json` | Project, gallery and slide data, read by the pages at build time; `src/data/fr/` holds the French version. A photo can have a larger copy (`large`, or `largeDirectory` for a numbered series, as in `origami.json`) that the photo viewer opens when the file exists. |
| `src/lib/` | Helpers: page URLs, `**bold**` text in the data, slide lists. |
| `src/styles/global.css` | Styles of the whole site. |
| `public/` | Files served as-is: images, PDF résumés, the Upsilon Ecosystem documentation and downloads, `robots.txt`, `sitemap.xml`. Images are WebP; each page keeps a JPEG copy of its header image for social sharing, since not every network reads WebP. |

Internal links stay relative so the site also works under a sub-path, such as PR previews.

## Deployment

GitHub Actions builds the site and publishes `dist/` on the `gh-pages` branch: on every push to `master` (production), and under `pr-preview/pr-<number>/` for each pull request.
