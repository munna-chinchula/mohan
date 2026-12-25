# Editing the portfolio

## Where to go

| To change | Open |
| --- | --- |
| A case study or its homepage card | `projects/<name>/` (see [projects/README.md](projects/README.md)) |
| Hero, journey, life beyond the screen, footer | `home/<screen>/<section>/` |
| Project grid and card order | `home/<screen>/projects/` |
| Anything common to all screen sizes | `home/shared/` or `shared/styles/` |

Then run `node build.mjs` and `node scripts/check-site.mjs`.

The desktop, tablet and mobile folders are all build inputs. Identical homepage content is rendered once; if one screen size differs, the renderer emits separate variants.

Paths inside HTML fragments start from the published page, not from the source file.

## Shared behaviour

- `home/shared/hero/navigation.html` and `navigation.js`: navigation and mobile menu
- `assets/shared/smooth-scroll.js`: smooth scrolling and anchor navigation
- `home/shared/life-beyond-screen/script.js`: photo loop
- `home/shared/selected-works/responsive.js`: project grid scaling
- `projects/<name>/shared/script.js`: case study navigation
- `projects/vasthra-shree/shared/experience-gallery.js`: app screen gallery

`index.html`, the pages under `case-studies/` and `dist/` are build outputs.
