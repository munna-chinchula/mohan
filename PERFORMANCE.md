# Loading and rendering repair — December 3, 2026

## Findings

The live URL returned HTTP 200 with an empty HTML body for the homepage and Vasthra case study during HTTP checks. `/script.js` returned 404. This is a deployment/delivery problem, in addition to the page weight problems below. The exact Vercel account setting responsible has not been verified. The live deployment has not been changed by this repair.

The previous Vasthra document contained about 17,700 elements and 2,400 image tags across three device layouts. Gallery startup cloned more phone mockups, even in hidden layouts. Large PNG artwork appeared under multiple URLs, and pages linked 38–50 stylesheets.

## Changes

- Inactive device layouts stay in inert templates; only the current screen-size layout enters the live document. Switching breakpoints replaces it.
- Gallery copies initialize near the viewport. Manual scrolling and pause controls remain available.
- Below-the-fold images load lazily. Local image files are deduplicated by content and delivered as smaller WebP assets. Original source artwork remains unchanged.
- Local styles are combined into one content-hashed file per page. The production folder includes only referenced resources and the Lenis license.
- The hero uses a poster before loading video, pauses offscreen, and respects reduced-motion and data-saving preferences.
- `vercel.json` explicitly builds with `node build.mjs` and publishes `dist/`. Content-hashed images and styles receive long-lived cache headers.

The image conversion run reduced 90 unique source images from 93,679,186 to 13,844,852 bytes (about 85%). This compares the image set, not a visitor's initial download or a measured speed score.

## Validation

Run `node build.mjs`, `node scripts/check-site.mjs`, and `node scripts/check-performance.mjs`.

Local browser checks covered phone, tablet and desktop breakpoints, the homepage, both case studies and contact navigation. Only one case-study layout was mounted; no broken loaded images or browser errors were observed. At the initial Vasthra viewport, the live document had 5,936 elements and one un-cloned gallery group. Device layouts retain their original detailed mockup markup, so further simplification remains possible.

These checks are not real-device Core Web Vitals measurements. Recheck the actual deployment after publishing.

## Publishing and live verification

Nothing was pushed or deployed for this repair. When publishing is authorized:

1. Include the generated `assets/shared/optimized/` files and manifest, generated CSS bundles, source changes and `vercel.json`.
2. Confirm the Vercel project uses the repository root, framework Other, build command `node build.mjs`, and output directory `dist`. Remove conflicting dashboard overrides. Python is not needed on Vercel; optimized assets are already generated.
3. Redeploy the corrected commit, then verify nonempty HTML, successful JavaScript/CSS/image responses and direct case-study routes.
4. Test a fresh browser session on phone and desktop, navigation, Gmail draft links and both external Medium articles. Measure loading on a throttled mobile connection after the deployed pages work.

To regenerate image delivery assets after replacing source artwork, run `scripts/optimize-images.py` with Python and Pillow, then rebuild. The optimizer resumes existing nonempty content-hashed files.
