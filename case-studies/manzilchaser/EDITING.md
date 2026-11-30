# Editing the ManzilChaser case study

Choose desktop/, tablet/ or mobile/, then the section name. Edit index.html for content and styles.css for that device’s section styling. The layouts are independent, so changes to one device do not silently replace another. Parts 2–4 include all their associated decisions within one named folder.

- sections.json defines the shared section order and Figma sources.
- Each device’s layout.html and styles.css define its page layout.
- mobile/hero/laptop.html and headline.html hold the hero artwork positioned by the mobile layout.
- assets/ holds shared section artwork. Paths in fragments are relative to the assembled case-study page.
- navigation.html, script.js and styles.css are shared page behavior and styling.
- page.html and render.mjs assemble the three layouts and shared footer.
- index.html is generated output. Edit the device sections instead.

Run node server.mjs from the portfolio root and open http://127.0.0.1:5173/case-studies/manzilchaser/. Run node build.mjs and node scripts/check-site.mjs before publishing.

The full portfolio landing page remains at the repository root. Its sections are under sections/. Homepage ManzilChaser cards remain under sections/selected-works/manzilchaser/laptop/, tablet/ and mobile/. They link to this case study.
