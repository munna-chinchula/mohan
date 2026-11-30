# Editing ManzilChaser

Use sections.json to find a named folder under chapters/. Edit its index.html for content, styles.css for section appearance, and assets/ for artwork. Image paths start with chapters/<folder>/ and are relative to the assembled case study. Each chapter README records its Figma source.

Shared files:
- page.html: page shell, fonts, stylesheet order, shared footer.
- navigation.html: site navigation.
- sections.json: the 17 chapters in reading order.
- styles.css: shared paper/grid styling and responsive adjustments; loaded after chapter styles.
- render.mjs: assembles fragments and reuses the portfolio footer.
- script.js: responsive scaling, menu, scroll navigation and pending-link dialog.
- index.html: generated output; edit chapter sources instead.

Run node server.mjs from the portfolio root to preview at http://127.0.0.1:5173/sections/selected-works/manzilchaser/. Run node build.mjs and node scripts/check-site.mjs before committing. The build does not publish by itself.

Desktop retains the supplied Figma proportions. Below 700px, chapters reflow into a readable column. Homepage work cards stay in the existing laptop/, tablet/, and mobile/ folders. Their artwork remains in assets/.
