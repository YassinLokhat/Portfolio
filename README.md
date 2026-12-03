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
| `src/components/home/` | Sections of the homepage, shared by both languages. |
| `src/i18n/home.ts` | Homepage text, in English and French. |
| `src/data/*.json` | Project, gallery and slide data. Read by the homepage at build time and published as `/data/*.json` for the scripts of the other pages. |
| `public/` | Files served as-is: images, CSS, JS, fonts, PDF résumés, `robots.txt`, `sitemap.xml`. |

Internal links stay relative so the site also works under a sub-path, such as PR previews.

## Deployment

GitHub Actions builds the site and publishes `dist/` on the `gh-pages` branch: on every push to `master` (production), and under `pr-preview/pr-<number>/` for each pull request.
