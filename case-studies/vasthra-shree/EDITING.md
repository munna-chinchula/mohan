# Editing Vasthra Shree

The full-page spacing and continuous paper now follow Figma 408:47314. `updated-layout.css` sets the paper background, hero decoration and 60px gaps; section heights remain in each named section's index.html. The shared mobile footer follows Figma 294:16231.

The Final Experience gallery includes all seven Figma screens. `experience-gallery.js` adds continuous scrolling, mouse drag, native touch/trackpad scrolling, keyboard arrows/Home/End, and a pause control. Automatic motion pauses during hover/focus and respects reduced-motion preferences. Original screen markup remains in each screen-size folder; the two looping copies are created only in the browser and hidden from assistive technology.

Edit the section's index.html and styles.css inside desktop/, tablet/, or mobile/. Shared page rules are in styles.css. Section order is in sections.json. Original Figma assets live in assets/<section-name>/. Do not edit generated index.html directly.

The final-experience section follows the full-page Figma banner, which supersedes the separate duplicated Shift comparison. The shared footer stays in /sections/footer/.
