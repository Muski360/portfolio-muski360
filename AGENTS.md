# Repository Guidelines

## Project Structure & Module Organization

This React 19 portfolio uses Vite and React Router. Put pages in `src/pages/` and reusable components in the appropriate feature folder under `src/components/`. Keep hooks in `src/hooks/`, portfolio content in `src/data/`, and CSS in `src/styles/`.

When adding a page, define its path and metadata in `src/routes.js` and map its ID to the page component in `src/App.jsx`. The production build uses the same routes to generate static HTML.

Store published media and fonts in `public/media/` and `public/fonts/`. Keep source artwork in `references/`. Consult `DESIGN.md` for visual conventions and `docs/motion-system.md` for animation behavior.

## Build, Test, and Development Commands

Run these commands from the repository root.

1. `npm ci` installs dependencies from `package-lock.json`.
2. `npm run dev` starts the Vite development server.
3. `npm run lint` checks JavaScript and JSX with ESLint, including React Hooks and Fast Refresh rules.
4. `npm run build` bundles the site and prerenders every route and the 404 page into `dist/`.
5. `npm run preview` serves the latest production build locally.

## Coding Style & Naming Conventions

Use ES modules, two-space indentation, single quotes for JavaScript strings, double quotes for JSX attributes, and no trailing semicolons. Name component files in PascalCase (`BlackHoleScene.jsx`), hooks with a `use` prefix (`useMotion.js`), and helpers in camelCase (`blackHole.js`). Keep browser-only initialization inside effects so prerendering works without a DOM.

## Testing Guidelines

There is no configured test runner, test naming convention, or coverage threshold. Run lint and build before opening a pull request. In preview, open changed routes directly and through site navigation. Check desktop and mobile layouts, keyboard navigation, and reduced-motion behavior. For route changes, verify the generated page title and description.

## Commit & Pull Request Guidelines

Follow the recent Git history with a lowercase type and a short summary, such as `feat: add project filters`, `fix: restore keyboard focus`, or `docs: update setup instructions`.

Describe the change and its purpose, link relevant issues, and list the checks you ran. Include desktop and mobile screenshots for layout changes or a short recording for motion changes.
