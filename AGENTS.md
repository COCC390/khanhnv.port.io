# Game Developer Portfolio

## Project Scope

- This repository contains a static, client-side portfolio built with React and Vite.
- The site is published with GitHub Pages. It has no application backend, database, or cache.
- Use JavaScript and JSX, matching the current `ProjectStructure.md`. Use TypeScript only if the user requests it or the project has already migrated to TypeScript.
- Character dialogue, animation, and navigation interactions run in the browser using React state and CSS or browser APIs.
- Do not add a server, API, authentication, database, or external service unless the user asks for it.

## Project Planning and Documentation

- Read `ProjectStructure.md` before changing the app's folder structure or deployment setup.
- Keep `ProjectStructure.md` updated when the project structure, scope, or GitHub Pages deployment changes.
- If the user identifies a separate task-planning document, read it before changing project scope or task status and keep it current as requested.
- Do not assume an external planning file or path exists when it is not present in the repository.

## Build and Commands

- Install dependencies: `npm install`
- Start local development: `npm run dev`
- Build the static site: `npm run build`
- Preview the production build: `npm run preview`
- Run `npm run` and inspect `package.json` before relying on any additional script; do not assume lint or test scripts exist.
- Vite writes production output to `dist/`. Do not edit generated files in `dist/` by hand.

### Development Environment

- Use the Node.js version specified in `package.json`, `.nvmrc`, or repository documentation when present.
- The Vite development server prints its local URL when started; its default port may change if that port is occupied.
- Node.js and npm are development/build tools. GitHub Pages serves the generated static files and does not run a Node.js server.

## Code Style

- Follow the existing project conventions and keep changes focused.
- Use two spaces for indentation, single quotes in JavaScript, and omit semicolons.
- Keep lines near or below 100 characters where practical.
- Use descriptive names and focused React components. Use `URL`, `API`, and `ID` capitalization in names.
- Keep editable portfolio content and project metadata in `public/content/`; keep its loaders in `src/data/`.
- Use local React state for simple interactions. Add a shared state library only when the app's needs justify it and the user agrees.
- Keep components accessible: use semantic elements, keyboard-operable controls, useful image alt text, and visible focus states.
- Respect reduced-motion preferences for nonessential animation.

## Testing and Verification

- Do not add or run tests unless the user asks for them.
- If the user asks for verification, inspect the available scripts and use the checks that the repository actually defines.
- When a production build is requested or needed to verify a deployment change, run `npm run build` and report any errors.

## Architecture

- UI: React with JavaScript/JSX.
- Build tool: Vite.
- Styling: CSS; add a styling library only if requested or already used by the project.
- State: React component state for character expressions, dialogue, menus, and other local interactions.
- Static portfolio information and the owner's Word CV: `public/content/`.
- Reusable UI: `src/components/`; page areas: `src/sections/`.
- Assets imported by code belong in `src/assets/`. Assets that need a stable public URL belong in `public/`.
- Do not add backend frameworks, server-side rendering, a database, or runtime environment variables for this GitHub Pages site.

## GitHub Pages Deployment

- For the project repository named `Portfolio`, set Vite's `base` to `/Portfolio/` in `vite.config.js`.
- If the repository is renamed, update `base` to match the repository path. For the special user-site repository `COCC390.github.io`, use `/`.
- Publish through a GitHub Actions workflow in `.github/workflows/` and select **GitHub Actions** under repository **Settings → Pages**.
- Use Vite-aware asset imports or base-aware paths. Do not assume the site is hosted at the domain root.
- Keep deployment configuration in sync with `ProjectStructure.md` and the actual repository name.

## Security and Privacy

- Never commit passwords, tokens, private API keys, or other secrets.
- Anything bundled into a static frontend is visible to visitors. Do not put secrets in source code, public assets, or `VITE_*` variables.
- Validate and encode external URLs used in project data. Use safe link attributes when opening links in a new tab.
- Use HTTPS links for external resources where available.
- Do not collect or persist visitor data unless the user explicitly requests that feature.

## Git Workflow

- Inspect the current branch and `git status` before making changes; preserve unrelated user work.
- Do not commit or push unless the user asks.
- Never force-push to the main branch.
- When asked to prepare a deployment or verify a production change, build the static site and report the result.

## Configuration

- Keep Vite's `base` setting aligned with the repository name and deployment URL.
- Document any new nonsecret configuration in `README.md` and update `ProjectStructure.md` if it changes the project layout or deployment process.
- Do not add `.env` files for secrets to a client-only GitHub Pages project. Build-time values exposed to the browser are public.
