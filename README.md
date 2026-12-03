# Mohan Rao Portfolio

Start with a screen-size folder:

- [Desktop](desktop/)
- [Tablet](tablet/)
- [Mobile](mobile/)

Each contains **hero**, **case-studies**, **journey-so-far**, **life-beyond-the-screen**, and **footer**. Inside case-studies are **manzilchaser**, **vasthra-shree**, **academic-app**, and **parkease**.

ManzilChaser and Vasthra Shree contain their complete named case-study sections for every screen size. Academic App and ParkEase contain their homepage cards and published Medium destinations. Their articles open in new tabs.

Original images, icons, video and shared scripts are included. Shared artwork stays in one location; every project's assets/README.md links directly to its real images. See [FOLDER-GUIDE.md](FOLDER-GUIDE.md) for the full map.

## Preview and check

Run `node build.mjs`, then `node server.mjs` and open http://127.0.0.1:5173. Rebuild after editing source files. No package installation is required.

Run `node build.mjs` and `node scripts/check-site.mjs` before publishing. The build generates index.html, both local case-study pages and dist/. Edit source fragments in the device folders, not generated pages.

## Shared features

- Local Lenis smooth scrolling on the homepage and both case studies, respecting reduced motion.
- Infinite and manual Vasthra gallery scrolling with pause/play controls.
- LinkedIn and Medium profiles open in new tabs.
- Mail and Email Me open Gmail with an editable draft addressed to mohanrao.chinchula@gmail.com.
- Resume and Instagram remain pending because their destinations have not been supplied.

Read [EDITING.md](EDITING.md) for editing rules and [HANDOFF.md](HANDOFF.md) for continuation notes.

See [PERFORMANCE.md](PERFORMANCE.md) for image optimization, loading changes, and deployment verification. Vercel must build from the repository root using `node build.mjs` and publish `dist/`; these settings are now explicit in vercel.json.
