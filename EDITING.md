# Editing the portfolio

1. Choose desktop/, tablet/, or mobile/.
2. Open hero/, case-studies/, journey-so-far/, life-beyond-the-screen/, or footer/.
3. Edit index.html and styles.css there.
4. For a project card, edit case-studies/<project>/card.html and card.css.
5. For a full study, open case-studies/manzilchaser/ or case-studies/vasthra-shree/ and choose its named section. sections.json controls reading order for that device.
6. Run `node build.mjs`, then `node scripts/check-site.mjs`.

The three device folders are actual build inputs. Identical homepage content is rendered once for accessibility and performance. If you change content for just one device, the renderer emits separate conditional variants automatically. Each device's stylesheet is still loaded with its existing responsive rules. Shared foundations in sections/ apply to all three devices.

Paths inside section fragments resolve from the final page URL, not the source fragment's folder. Keep existing image paths when moving or editing markup. Each project's assets/README.md links to the physical shared asset folders.

## Shared behavior

- sections/hero/navigation.html and navigation.js: homepage navigation and mobile menu.
- assets/shared/smooth-scroll.js: local Lenis, reduced motion and visible-section anchor navigation.
- sections/life-beyond-screen/script.js: homepage photo loop.
- sections/selected-works/responsive.js: project grid scaling.
- case-studies/<project>/script.js: case-study navigation and related-work keyboard scrolling.
- case-studies/vasthra-shree/experience-gallery.js: infinite and manual seven-screen gallery.
- case-studies/vasthra-shree/updated-layout.css: latest continuous-paper composition.

Footer content lives independently in desktop/footer/, tablet/footer/ and mobile/footer/. The shared renderer reuses these same sources on both case studies. Contact styling common to all sizes lives in sections/footer/styles.css.

Academic App and ParkEase are hosted on Medium. Their case-study.json records the destination and new-tab behavior; do not invent local full-study sections without a supplied design.

Generated index.html files and dist/ are build outputs. dist/, .qa/, .design-archive/, local experiments and temporary tooling are excluded from GitHub. All production source files and referenced assets must be committed together.
