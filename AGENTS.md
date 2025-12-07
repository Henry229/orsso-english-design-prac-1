# Repository Guidelines

This guide explains how to work inside the AI learning platform project so contributions stay consistent and easy to review.

## Project Structure & Module Organization
- Entry: `index.tsx` mounts the app; `App.tsx` wires the top-level layout.
- UI sections live in `components/` (e.g., `Navbar.tsx`, `Hero.tsx`, `Features.tsx`, `FAQ.tsx`, `Testimonials.tsx`, `Footer.tsx`) and are imported into `App.tsx`.
- Global styles and Tailwind layers are in `index.css`; design tokens live in `tailwind.config.js`. Build/tooling configs sit at the repo root (`vite.config.ts`, `tsconfig.json`, `postcss.config.js`).
- Add static assets to a `public/` folder when needed; Vite serves them from the site root.

## Build, Test, and Development Commands
- `npm install` — install dependencies (Node.js required).
- `npm run dev` — start the Vite dev server for local work.
- `npm run build` — produce an optimized production bundle in `dist/`.
- `npm run preview` — serve the built bundle locally to smoke-test production output.

## Coding Style & Naming Conventions
- TypeScript is strict; keep props and return types explicit. Prefer functional components (the existing files use `React.FC`).
- File names for components match their default export and use PascalCase; hooks/functions use camelCase (`useFeatureConfig`, `formatTitle`).
- Use Tailwind utility classes in JSX; extend shared tokens in `tailwind.config.js` rather than hard-coding repeated values.
- Follow the existing 2-space indentation, single quotes, and trailing semicolons. Run your formatter before opening a PR (Prettier with default Vite/React settings is recommended).

## Testing Guidelines
- No automated tests are present yet; add coverage alongside new features. Favor Vitest + React Testing Library with specs named `*.test.tsx` colocated with components or in `__tests__/`.
- Cover rendering, interactive states, and edge cases. Keep tests deterministic; mock network or AI calls if introduced later.
- Include the test command you ran (e.g., `npx vitest`) in the PR description once a test script is added to `package.json`.

## Commit & Pull Request Guidelines
- Write concise, imperative commit titles (e.g., `Add testimonials carousel`). Keep related changes in one commit when possible.
- PRs should describe the change, rationale, and verification steps; link issues or tickets. Attach screenshots/gifs for UI updates.
- Ensure `npm run build` (and tests, when added) pass before requesting review. Note any follow-ups or known limitations explicitly.

## Security & Configuration Tips
- Secrets belong in `.env.local` (e.g., `GEMINI_API_KEY`); never commit them. Use `import.meta.env` to access runtime variables.
- Avoid logging sensitive data. Remove placeholder keys from sample configs before merging. Keep dependencies minimal to limit supply-chain risk.
