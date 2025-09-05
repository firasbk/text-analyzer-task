# Angular + Vite Text Analyzer (POC)

A small, production-style Angular 20 application showcasing a Vite-based setup, unit/E2E testing, and a clean component/service design. The app analyzes text to count either vowels or consonants. It supports two modes:

- Offline: compute counts locally in the browser
- Online: call a backend API via a `/api/analyze` endpoint

## Tech Stack

- Angular 20 (standalone components, router, forms)
- Vite 7 with `@analogjs/vite-plugin-angular` for Angular + Vite integration
- TypeScript 5.9
- Vitest 3 + `@analogjs/vitest-angular` for unit tests (jsdom + Angular TestBed)
- Cypress 15 for end-to-end tests
- ESLint 9 (`@angular-eslint` v20) + Prettier 3 for linting/formatting
- Bootstrap 5 for base styling
- zone.js for async patching

## What This App Does

- Provide a simple UI to analyze user-entered text
- Toggle between offline (local) and online (API) analysis
- Choose analysis kind: `Vowels` or `Consonants`
- Display results as cards with input, mode, kind, timestamp, and counts
- Persist a limited result history in the browser

## Local Development

Prerequisites:
- Node.js 18+ and npm

Install and run:
- `npm install`
- `npm run dev` → serves at `http://localhost:4200`

Vite dev server settings:
- Port: `4200`
- Proxy: requests to `/api` are forwarded to `BACKEND_URL` (or `VITE_API_BASE_URL`) if provided

Configure backend target (optional):
- Create a `.env.local` at the project root and set one of:
  - `BACKEND_URL=http://localhost:8080`
  - or `VITE_API_BASE_URL=http://localhost:8080`

With that set, toggling “Online (API)” in the UI calls `POST {target}/analyze`.

## Build & Preview

- `npm run build` → production build into `dist/`
- `npm run preview` → serve the built app locally (default port 5000)

## Testing

Unit tests (Vitest):
- `npm run test` → run once in CI mode
- `npm run test:ui` → watch mode with UI (if enabled)
- `npm run test:update` → update snapshots

E2E tests (Cypress):
- `npm run cy:open` → interactive runner
- `npm run e2e` → headless run

Configs:
- Vitest: `vitest.config.ts`, `src/test-setup.ts`, `vitest.setup.ts`
- Cypress: `cypress.config.ts` (baseUrl `http://localhost:4200`)

## Linting & Formatting

- `npm run lint` → ESLint checks
- `npm run format` → Prettier write
- `npm run format:check` → Prettier check