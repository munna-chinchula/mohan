# Editing ManzilChaser

Find the section in sections.json, then open the matching numbered folder under sections/.

- index.html: desktop content and layout.
- mobile.html: mobile content for sections 01–15.
- styles.css: section-specific desktop styles. Section 16 includes its own mobile rules.
- assets/: section artwork when used; existing shared project artwork is referenced where appropriate.
- README.md: section name and Figma reference.

The 16 folders run from 01-hero through 15-results and 16-next-works. Section 16 keeps this order: Vasthra Shree, Academic App, ParkEase App, ManzilChaser. Its row supports touch and keyboard scrolling.

## Shared layouts

- page.html: page shell, font links, stylesheet order.
- navigation.html and script.js: interactive site navigation, responsive sizing, carousel keys and pending-link dialog.
- sections.json: all 16 sections in display order.
- render.mjs: assembles desktop, mobile, next works and the shared footer.
- styles.css: shared case-study paper and typography.
- layouts/mobile/case-study.html and case-study.css: the 390px Figma mobile shell and styles.
- layouts/mobile/assets/: mobile-specific artwork.
- index.html: generated output; edit the section sources instead.

The mobile case study follows frame 376:13398 below 700px, scaling proportionally to phone width. The existing contact footer remains shared at ../../footer/. Homepage project cards stay separate in laptop/card.html, tablet/card.html and mobile/card.html, with their matching card.css files.

## Preview and verify

Run node server.mjs from the portfolio root and open http://127.0.0.1:5173/sections/selected-works/manzilchaser/. Run node build.mjs and node scripts/check-site.mjs before committing. A build does not push to GitHub.
