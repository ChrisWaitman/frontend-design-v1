# Repository guide

## Commands

- `npm run dev` — start the Vite development server.
- `npm run build` — run TypeScript project builds, then create the production bundle.
- `npm test` — run the full Vitest suite.
- `npm test -- src/features/masterdata/accounts/__tests__/DetailPage.test.tsx` — run one test file.
- `npm test -- src/features/masterdata/accounts/__tests__/DetailPage.test.tsx -t "shows only delivery addresses linked to the account"` — run one named test.
- `npm run lint` — run ESLint.
- `npm run format:check` — check Prettier formatting; `npm run format` applies it.

Vitest uses `jsdom` and `src/test/setup.ts`, as configured in `vite.config.ts`.

## Architecture

- `src/main.tsx` loads fonts and global CSS, then mounts `App` inside `AppProviders`. `src/app/App.tsx` provides route-level Suspense; `src/app/router.tsx` owns the route tree.
- `AppShell` is the shared route layout for navigation, breadcrumbs, and page content. Substantial route pages are lazy-loaded from feature modules.
- Domain UI and its data live under `src/features/`. Customer/vendor records and delivery addresses are local JSON fixtures; invoices and the demo profile use typed TypeScript fixtures. There is no server-backed data layer.
- Account detail pages connect related records by stable account IDs: delivery addresses use both `accountType` and `accountId`, and invoices use `accountId`. Keep linked fixture records consistent when IDs change.
- `src/theme/theme.ts` defines Light, Dark, and Catppuccin Latte, Frappé, Macchiato, and Mocha. `AppProviders` applies the selected theme and persists the preference in local storage. Global CSS and master-data styles use MUI-generated CSS variables so they follow the selected palette.

## Repository conventions

- Use feature-local components, data, types, and tests. Feature `index.ts` files are the public entry points where present; the central router imports pages through those entries.
- Account and delivery-address JSON is validated at the data boundary. `accounts/data/accounts.ts` checks record shapes; `delivery-addresses/data/deliveryAddresses.ts` also checks duplicate identifiers and account ownership. Invalid fixture data throws rather than silently producing incomplete records.
- MUI is the component and theme system; use `sx` and semantic theme tokens for component styling. The master-data feature has a CSS-module pattern: `Masterdata.module.css`, the `masterdataClassNames` helper in `styles.ts`, and reusable MUI style objects in `sx.ts`. Global resets, focus styling, and reduced-motion behavior belong in `src/styles/global.css`.
- The visual identity uses Manrope for UI text and IBM Plex Mono for selected data labels. Follow `.github/instructions/frontend-design.md` when creating or substantially reshaping UI; keep custom styling aligned with the shared theme.
- Fixture dates are generally date-only `YYYY-MM-DD` values; preserve that meaning when formatting. Keep monetary amounts numeric in data, show the currency explicitly, and format at the UI boundary. Do not invent invoice, tax, payment, or balance calculations without an explicit business rule.
- Tests are organized alongside features in `__tests__` directories and use Vitest, React Testing Library, and `user-event`.
- The workspace-root `.mcp.json` configures Playwright MCP for browser-based checks. It requires Node.js 18+ and `npx`; the server package is fetched by `npx` when the server starts.
- Path-scoped guidance in `.github/instructions/` supplements this file, especially the React/TypeScript and CSS/MUI conventions.
