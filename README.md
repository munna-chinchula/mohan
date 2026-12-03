# Mohan Rao Portfolio

## Preview and build

Run `npm run dev` or `node server.mjs`, then open http://localhost:5173. Refresh after editing a section to see the change.

Run `npm run build` or `node build.mjs` to regenerate the pages and `dist/` before sharing or publishing. No package installation is required. Do not edit generated `index.html` pages directly.

## Folder guide

- `sections/hero/`: homepage hero and navigation.
- `sections/selected-works/`: work section layout and project order.
- `sections/selected-works/manzilchaser/`: homepage ManzilChaser cards.
- `case-studies/manzilchaser/`: complete case study, with desktop/, tablet/ and mobile/ section folders.
- `sections/selected-works/vasthra-shree/`: Vasthra Shree card.
- `case-studies/vasthra-shree/`: Vasthra Shree case study with 12 named sections in desktop/, tablet/ and mobile/.
- `sections/selected-works/academic-app/`: Academic App card.
- `sections/selected-works/parkease/`: ParkEase card.
- `sections/journey/`: experience timeline.
- `sections/life-beyond-screen/`: looping photo gallery.
- `sections/footer/`: contact footer.

Each project has separate `laptop/`, `tablet/`, and `mobile/` folders containing `card.html` and `card.css`, with shared artwork in `assets/`. See `sections/selected-works/DESIGN.md` for Figma references and verification steps. The complete case study lives in `case-studies/manzilchaser/`, organized into named desktop, tablet and mobile sections. Read its `EDITING.md` for the full editing workflow.

`page.html` defines the homepage shell. `styles/shared.css` contains shared homepage styles. `render-page.mjs` combines homepage fragments; `build.mjs` generates the static output.

The case study opens at `/case-studies/manzilchaser/`. The previous project-folder URL redirects there.

Fonts load from Fontshare and Google Fonts; Lenis loads from jsDelivr. Native scrolling remains available if Lenis cannot load. The photo loop pauses on hover or keyboard focus and respects reduced motion.

## Pending content

Email, resume and social URLs still need your content. Their unconfigured actions display a pending-link message. Academic App and ParkEase open their Medium case studies from all project cards. Vasthra Shree opens at `/case-studies/vasthra-shree/` from the homepage and ManzilChaser related-work cards.

Read `HANDOFF.md` to continue in another chat or account.
