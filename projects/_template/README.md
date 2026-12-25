# Adding a case study

Replace `my-project` with a short name in lowercase with hyphens.

## A project that links to an article (simplest)

1. Copy `projects/parkease/` to `projects/my-project/`.
2. In each `card/<screen>/` folder, edit the text, images and link in `card.html`, and give the CSS classes new names so they don't clash with ParkEase.
3. Put the images in `assets/card/` and the article address in each `<screen>/case-study.json`.
4. Add the project to `home/<screen>/projects/projects.json`.
5. Add its placeholder to `home/<screen>/projects/index.html`: `{{card-laptop:my-project}}` for desktop, `{{card-tablet:my-project}}`, `{{card-mobile:my-project}}`.
6. Add the three `card.css` lines to `page.html`.

## A full case study page

Do the steps above, then:

1. Copy `shared/` from an existing full case study and edit `page.html`, `navigation.html` and `render.mjs` (change the project name).
2. Add the `desktop/`, `tablet/` and `mobile/` section folders, each with `sections.json`.
3. Run `node build.mjs`. It finds every `shared/render.mjs` by itself and creates `case-studies/my-project/index.html`.

A full case study needs its own design and content. Copying the folders gives you the structure only.
