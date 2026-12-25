# Projects

Each case study has one folder. Everything about it is inside.

```text
projects/<name>/
  card/desktop|tablet|mobile/   homepage card: card.html and card.css
  desktop|tablet|mobile/        case study sections for that screen size
  assets/card/                  images used on the homepage card
  assets/study/                 images used inside the case study
  shared/                       page shell, renderer, styles and scripts
```

Academic App and ParkEase are published on Medium, so they have a card and a `case-study.json` but no `shared/` folder.

## Edit a case study

| To change | Open |
| --- | --- |
| Homepage card (title, text, tag) | `<name>/card/<screen>/card.html` |
| A section of the case study | `<name>/<screen>/<section>/index.html` and `styles.css` |
| Order of sections | `<name>/<screen>/sections.json` and `<name>/shared/sections.json` |
| A Medium link | `<name>/<screen>/case-study.json` and the card's `card.html` |

Make the same change for desktop, tablet and mobile. Then run:

```sh
node build.mjs
node scripts/check-site.mjs
node server.mjs
```

Paths written inside HTML start from the published page, not from the file you are editing. Copy the pattern of the lines around them.

## Add a new case study

See [_template/README.md](_template/README.md).
