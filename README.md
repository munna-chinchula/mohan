# Chinchula Mohan Rao — Product Design Portfolio

**Live site: [mohanchinchula.vercel.app](https://mohanchinchula.vercel.app)**

A responsive portfolio with separate desktop, tablet and mobile layouts, built with plain HTML, CSS and JavaScript. A small Node.js script assembles the pages.

## Case studies

| Project | Read it | Everything about it |
| --- | --- | --- |
| ManzilChaser | [Case study](https://mohanchinchula.vercel.app/case-studies/manzilchaser/index.html) | [projects/manzilchaser](projects/manzilchaser/) |
| Vasthra Shree | [Case study](https://mohanchinchula.vercel.app/case-studies/vasthra-shree/index.html) | [projects/vasthra-shree](projects/vasthra-shree/) |
| Academic App | Medium article, linked from the homepage | [projects/academic-app](projects/academic-app/) |
| ParkEase | Medium article, linked from the homepage | [projects/parkease](projects/parkease/) |

To add or edit a case study, start with [projects/README.md](projects/README.md).

## Run it locally

Requires Node.js. No package installation is needed.

```sh
node build.mjs               # assemble the pages and dist/
node server.mjs              # preview at http://127.0.0.1:5173
node scripts/check-site.mjs  # check links and page completeness
```

## How the repository is organised

| Path | What it holds |
| --- | --- |
| `projects/` | **One folder per case study:** homepage card, sections for each screen size, images, page shell |
| `home/` | Homepage sections: hero, project grid, journey, life beyond the screen, footer |
| `shared/` | Common styles |
| `assets/shared/` | Bundled scripts, optimised images and generated CSS |
| `scripts/` | Build helpers and checks |
| `page.html`, `render-page.mjs`, `render-responsive.mjs` | Homepage template and renderer |
| `build.mjs`, `server.mjs` | Build and local preview |
| `vercel.json` | Deployment settings |
| `case-studies/`, `index.html`, `sections/` | Published page addresses, written by the build or kept as redirects. Don't edit |

## How it works

- The build renders the homepage and both case studies from `projects/` and `home/`.
- Only the layout for the visitor's screen size is placed in the live page.
- Images are served as optimised WebP files and load as needed.
- Smooth scrolling and the hero animation respect reduced-motion settings.
- Vercel runs `node build.mjs` and publishes `dist/`.

## More documentation

- [FOLDER-GUIDE.md](FOLDER-GUIDE.md): full folder map and page routes
- [EDITING.md](EDITING.md): how to edit content and styles
- [PERFORMANCE.md](PERFORMANCE.md): loading and image optimisation notes
- [HANDOFF.md](HANDOFF.md): working notes for continuing development
