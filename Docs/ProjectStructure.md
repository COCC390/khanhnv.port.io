# Project Structure — Game Developer Portfolio

This portfolio runs in the browser as a static React and Vite app. Home opens three Showcase
views and a CV view. About, Contact, and Settings open as dialogs on Home.

```text
khanhnv.port.io/
├── Docs/                     # Architecture, coding rules, and this document
├── public/content/
│   ├── portfolio.json        # Editable home, popup, and showcase content
│   ├── sound/                # Background music files provided by the portfolio owner
│   └── cv.docx               # Word CV provided by the portfolio owner
├── public/licenses/          # License distributed with the bundled font
├── src/
│   ├── assets/               # Figma artwork, speech bubble tail, and pixel font
│   ├── components/           # Navigation, speech bubble, dialogs, and content links
│   ├── data/
│   │   ├── publicContent.js  # Loads the config and resolves content file URLs
│   │   ├── startupAssets.js  # Waits for the opening view's images to decode
│   │   ├── useBackgroundMusic.js # Plays the generated playlist after opt-in
│   │   └── wordDocument.js   # Reads basic Word CV structure for the preview
│   ├── sections/             # Hero, Showcase, and CV views
│   ├── App.jsx               # Selects the visible view from the URL fragment
│   ├── index.css             # Layout and styles
│   ├── loading.css           # First-paint loading screen and wheel animation
│   └── main.jsx              # React entry point
├── index.html                # Vite entry point and pre-React loading screen
├── package.json              # Scripts and dependencies
├── vite.config.js            # GitHub Pages base path and background music playlist generation
└── README.md                 # Local commands and content editing examples
```

Import application artwork from `src/assets/`. Put editable content and project images in
`public/content/` so their URLs remain stable.
Vite writes generated production files to `dist/`.

## Navigation

- Home is available at the base URL or `#home`.
- The Showcase menu opens `#showcase/unity`. The tabs switch between `#showcase/unity`,
  `#showcase/android`, and `#showcase/other`. Project cards can show an optional contributions list.
- Unity Games filters its projects by `development`. Solo is selected by default, and Team
  includes group and company projects.
- `#cv` opens the configured Word CV preview and download. The default file is `cv.docx`.
- About and Contact use browser dialogs on Home and load their content from `portfolio.json`.
- Settings opens a browser dialog with an opt-in background music switch. The audio player stays
  mounted across routes. The site remembers the switch in local storage for future visits.

## Local development

```sh
npm install
npm run dev
npm run build
npm run preview
```

## GitHub Pages

Vite uses `base: '/khanhnv.port.io/'`, matching the current Git remote. Fragment navigation lets
each view open directly from the same static entry point. Update `base` if the repo path changes.
Use `/` for a dedicated GitHub user site or a custom domain served at the root.

The deployment uses GitHub Actions to publish `dist/`. Select **GitHub Actions** as the
deployment source in **Settings → Pages** when setting up the workflow.
The build job uploads `dist/` as `github-pages-<run_id>-<run_attempt>`. The deploy job waits for
artifact visibility before deploying the name supplied by the build job.

Vite lists audio files under `public/content/sound/` during the build and copies the files into
`dist/content/sound/`. The browser plays them from the site's base path.
