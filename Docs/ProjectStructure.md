# Project Structure — Game Developer Portfolio

This portfolio runs in the browser as a static React and Vite app. Home opens two Showcase
views and a CV view. About and Contact open as dialogs on Home.

```text
khanhnv.port.io/
├── Docs/                     # Architecture, coding rules, and this document
├── public/licenses/          # License distributed with the bundled font
├── src/
│   ├── assets/               # Figma artwork, speech bubble tail, and pixel font
│   ├── components/           # Navigation, speech bubble, dialogs, and content links
│   ├── data/
│   │   ├── cv.js             # CV summary and sections
│   │   ├── profile.js        # Home introduction and About and Contact copy
│   │   └── projects.js       # Unity and Android showcase data
│   ├── sections/             # Hero, Showcase, and CV views
│   ├── App.jsx               # Selects the visible view from the URL fragment
│   ├── index.css             # Layout and styles
│   └── main.jsx              # React entry point
├── index.html                # Vite HTML entry point
├── package.json              # Scripts and dependencies
├── vite.config.js            # GitHub Pages base path
└── README.md                 # Local commands and content editing examples
```

Import artwork from `src/assets/`. Use `public/` for any future assets that need a stable URL.
Vite writes generated production files to `dist/`.

## Navigation

- Home is available at the base URL or `#home`.
- The Showcase menu opens `#showcase/unity`. Links on both Showcase views switch between
  `#showcase/unity` and `#showcase/android`.
- `#cv` opens the CV view.
- About and Contact use browser dialogs on Home and load their content from `profile.js`.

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

The planned deployment uses GitHub Actions to publish `dist/`. Select **GitHub Actions** as the
deployment source in **Settings → Pages** when setting up the workflow.
