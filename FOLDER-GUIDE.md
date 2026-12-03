# Portfolio folder guide

The same structure exists in desktop/, tablet/, and mobile/:

```text
mobile/                       # same for desktop/ and tablet/
  hero/                       # index.html, styles.css, README.md
  case-studies/
    index.html                # homepage project grid
    styles.css
    projects.json             # project order for this screen size
    manzilchaser/
      card.html, card.css      # homepage card
      sections.json           # full case-study order
      hero/
      the-problem/
      what-i-found/
      how-i-decided/
      the-nine-decisions/
      part-1/
      part-2/
      part-3/
      part-4/
      results/
      next-works/
      assets/README.md        # links to shared original images
    vasthra-shree/
      card.html, card.css
      sections.json
      hero/
      the-opportunity/
      research-and-insights/
      design-exploration/
      the-final-experience/
      decision-1-location-first-home/
      decision-2-store-focused-shopping/
      decision-3-short-checkout/
      the-shift/
      final-experience/
      reflection/
      next-works/
      assets/README.md
    academic-app/
      card.html, card.css
      case-study.json         # published Medium article
      assets/README.md
    parkease/
      card.html, card.css
      case-study.json         # published Medium article
      assets/README.md
  journey-so-far/
  life-beyond-the-screen/
  footer/
```

Every full case-study section contains index.html, styles.css and README.md. Each screen-size project also has layout.html and shared device styles.css where needed.

## Shared code and original media

- sections/: shared section styles, behavior, navigation and original homepage images/video.
- sections/selected-works/<project>/assets/: original project-card artwork.
- case-studies/manzilchaser/assets/: original ManzilChaser section artwork.
- case-studies/vasthra-shree/assets/: original Vasthra section artwork.
- case-studies/<project>/: shared page shell, renderer, styles and behavior for the two local studies.
- assets/shared/: locally bundled Lenis and common scrolling behavior.
- styles/: shared foundations, navigation and conditional section visibility.

Shared assets are deliberately stored once. All screen-size implementations reference them; there are no missing image placeholders or three independent copies to keep synchronized.

## Page routes

- Homepage: /index.html
- ManzilChaser: /case-studies/manzilchaser/index.html
- Vasthra Shree: /case-studies/vasthra-shree/index.html
- Academic App and ParkEase: the supplied Medium article URLs in each case-study.json.

The old ManzilChaser project-card URL redirects to its current case-study page.
