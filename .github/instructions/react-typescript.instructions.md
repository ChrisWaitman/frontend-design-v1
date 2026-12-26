---
applyTo: "**/*.{ts,tsx,js,jsx}"
---

# React & TypeScript Project Instructions

These are the defaults for new React applications. For existing applications, preserve working conventions unless migration is explicitly requested.

## 1. Required stack
- TypeScript with `strict: true`.
- React function components and hooks.
- Vite.
- Material UI (MUI).
- Redux Toolkit for shared client-owned global state.
- TanStack Query for server state, fetching, caching, mutations, and invalidation.
- React Router.
- Apache ECharts via `echarts-for-react`.
- Vitest and React Testing Library.
- MSW for API mocking.
- ESLint and Prettier.

Use versions and configuration selected by the shared starter repository. Do not add competing libraries for a concern already covered by this stack.

## 2. Recommended folder structure

```text
src/
├── app/
│   ├── App.tsx
│   ├── router.tsx
│   └── providers/
├── features/
│   └── example-feature/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── types/
│       ├── utils/
│       ├── __tests__/
│       └── index.ts
├── components/
│   ├── layout/
│   ├── common/
│   └── charts/
├── store/
│   ├── slices/
│   ├── hooks.ts
│   └── index.ts
├── services/
│   ├── api/
│   └── config/
├── hooks/
├── types/
├── utils/
├── theme/
│   ├── theme.ts
│   ├── palette.ts
│   └── typography.ts
├── assets/
└── styles/
    └── global.css
```

### Structure rules
- Keep feature-specific components, hooks, services, types, and utilities inside the owning feature.
- Keep shared components, hooks, and utilities domain-agnostic. Domain-specific UI belongs with its feature unless intentionally shared.
- Put shared API-client configuration in `services/api/`; keep feature query functions and keys near the owning feature.
- Use `store/` only for client-owned global state.
- Put shared chart wrappers and defaults in `components/charts/`.
- Do not create empty folders or boilerplate files pre-emptively.
- Avoid generic dumping grounds such as `misc/` or `helpers/`.
- Prefer feature public exports over deep cross-feature imports.
- Do not move existing files solely to match this example.

## 3. TypeScript
- Avoid `any`; use precise types or `unknown` with narrowing.
- Prefer `interface` for extensible object contracts and `type` for unions, intersections, and aliases, following local conventions.
- Use discriminated unions for mutually exclusive states.
- Handle nullability deliberately. Avoid unsafe non-null assertions and type assertions.
- Keep types near their owning feature; put only genuinely global types in `src/types/`.
- Reuse generated API types and documented contracts.
- Do not silence compiler errors without understanding the mismatch.

## 4. React
- Use function components and hooks; do not introduce class components.
- Prefer composition over inheritance; keep components focused and straightforward to test.
- Use PascalCase for components and component filenames.
- Follow the repository's export convention; prefer named exports for reusable components.
- Keep components focused and props explicit.
- Follow the Rules of Hooks.
- Use stable keys based on item identity; avoid array indexes for mutable or reorderable lists.
- Keep rendering declarative. Use refs for imperative integrations or browser APIs.
- Extract custom hooks when they improve reuse or clarity; prefix names with `use`.
- Use `useMemo`, `useCallback`, and `React.memo` only for demonstrated performance or referential-stability needs.
- Do not use effects for values derivable during render.
- Use effects to synchronise with external systems, subscriptions, and imperative APIs—not as the default data-fetching mechanism.

## 5. State management
- `useState` / `useReducer`: local component or small subtree state.
- Redux Toolkit: shared client-owned state used across features or distant components.
- TanStack Query: all server-owned data, query cache, request lifecycle, mutations, and invalidation.
- Never store API response data or query results in Redux.
- Do not duplicate query loading/error/cache state in Redux.
- Keep Redux slices focused and use typed hooks from `store/hooks.ts`.
- Define stable TanStack Query keys in the owning feature's query module.
- Invalidate or update relevant queries after successful mutations.
- Handle cancellation, stale responses, retries, and optimistic updates deliberately.

## 6. API and data access
- Centralise shared API-client configuration, base URLs, authentication integration, and common transport errors.
- Keep endpoint-specific operations in feature services/query modules.
- Do not call HTTP clients directly from presentational components.
- Validate untrusted external data at runtime when correctness or security depends on its shape; TypeScript does not validate network payloads.
- Separate transport concerns from UI and domain calculations.
- Do not hard-code environment-specific URLs or credentials in feature components.
- Do not invent API fields or assume missing values have business meaning.

## 7. MUI and styling
- Use MUI as the default component and styling system.
- Use Lucide icons from `lucide-react` for new or changed iconography rather than MUI icons; retain MUI for components and styling. Existing projects may keep their current icon convention unless migration is explicitly requested.
- Reuse the shared MUI theme, palette, typography, spacing, and design tokens.
- Prefer MUI components and `sx` for component-level styling.
- Do not add another styling framework without a concrete, agreed reason.
- Avoid arbitrary values when a theme token or shared component exists.
- Keep global CSS limited to genuinely global concerns.
- Support the application's breakpoints.
- Prefer semantic HTML and accessible controls over clickable generic elements.
- Use `sx` for component-local styling, responsive behavior, pseudo-selectors, and conditional styles.
- Use `styled()` for reusable component styles, semantic variants, or complex styles that benefit from a named component; simple one-off styles can stay in `sx`.
- Preserve theme behavior in custom styling:
  - Read colors, typography, spacing, shape, breakpoints, and shadows from `theme`.
  - When the app supports multiple theme modes, make custom styles work across them rather than assuming a specific palette or background.
  - Access dynamic theme values through callback-style `sx`, such as `sx={(theme) => ({ ... })}`.
- Use MUI system props such as `p={2}` or `gap={2}` only on components that support them. In `sx`, use theme-scale values, such as `sx={{ p: 2 }}`, instead of arbitrary pixel values.
- Prefer responsive breakpoint objects—`{ xs, sm, md, lg, xl }`—over ad hoc media queries.
- Use top-level arrays in `sx` to compose style fragments when they improve readability, especially for conditional fragments. For responsive values, prefer breakpoint objects over responsive arrays for clarity.
- Keep selectors scoped to the component and avoid broad descendant selectors or DOM implementation details.
- Set component variants and common defaults in the shared theme when a style is part of the application's design system, rather than repeating it across components.
- Preserve MUI's slot and prop conventions when styling built-in components. Extend components rather than replacing their behavior or accessibility with generic DOM elements.
- Use global CSS only for resets and genuine application-wide concerns; do not use it for ordinary component layout or appearance.
- Avoid inline `style={{ ... }}` unless binding a genuinely dynamic CSS value that cannot be expressed safely by `sx` or `styled()`.
- `sx` does not mean every style belongs inline. Extract the style into `styled()` or the theme when it defines a reusable component or design pattern.

## 8. Routing and application setup
- Define routes centrally with React Router.
- Keep route composition separate from feature implementation.
- Lazy-load substantial route bundles when useful.
- Compose application-wide providers predictably in `app/providers/`.
- Do not instantiate duplicate Redux stores or QueryClients during ordinary rendering.
- Align authentication and authorisation with the backend; route guards are not a security boundary.

## 9. Charts
- Apache ECharts is the default charting engine.
- Use `echarts-for-react` through shared wrappers in `components/charts/`.
- Centralise common formatting, tooltips, axes, legends, resizing, empty states, accessibility, and export behaviour where appropriate.
- Keep domain calculations outside presentational chart components.
- Label units, time ranges, data provenance, and relevant uncertainty.
- Aggregate or downsample large time series where appropriate.
- Keep existing uPlot implementations if they are established and work well. Use uPlot for new cases only where a concrete performance/rendering requirement justifies it; document the exception. Do not maintain two defaults.

## 10. Forms, accessibility, and UX
- Follow the existing form and validation approach; do not introduce a second library without a reason.
- Keep validation rules close to the form or domain schema.
- Client-side validation is not a security control.
- Associate controls with accessible labels; placeholders are not labels.
- Ensure keyboard access, visible focus, accessible names, and semantic structure.
- Do not communicate meaning through colour alone.
- Provide loading, empty, error, validation, and success states.
- Preserve user-entered values after recoverable submission errors.

## 11. Errors and resilience
- Handle expected failures explicitly; do not swallow errors or use empty `catch` blocks.
- Show useful feedback without exposing stack traces, secrets, or internal details.
- Use error boundaries at appropriate route/application boundaries.
- Do not disguise failed requests as valid empty data.
- Log diagnostics through the established mechanism, excluding credentials and sensitive payloads.

## 12. Testing
- Use Vitest and React Testing Library for new projects.
- Test observable behaviour and user outcomes, not implementation details.
- Prefer accessible queries such as role, label, and visible text.
- Test important loading, success, empty, validation, and error paths.
- Unit-test pure utilities and domain calculations independently where practical.
- Use MSW for realistic network behaviour in tests.
- Add or update tests when behaviour changes; avoid brittle tests tied to incidental markup or arbitrary timeouts.

## 13. Performance
- Optimise based on evidence or a clear performance requirement.
- Use route-level code splitting where useful.
- Be mindful of large lists, expensive calculations, and large dependencies.
- Use pagination, virtualisation, aggregation, or memoisation when justified.
- Do not sacrifice readability for micro-optimisations.

## 14. Security, dates, and localisation
- Never put secrets or server credentials in client-side code.
- Treat browser environment variables as public unless explicitly guaranteed otherwise.
- Treat user input, URL parameters, API responses, and third-party content as untrusted.
- Avoid raw HTML; sanitise with an established library if genuinely required.
- Use established date, time, number, and localisation utilities.
- Keep raw values separate from formatted display strings.
- Store/exchange instants in a consistent documented format: UTC or ISO 8601 with explicit offset. Convert for display using the relevant IANA time zone.
- Make units explicit; never silently mix measurement conventions.

## 15. Existing projects
Inspect implementation, scripts, dependencies, tests, and architecture before changing code. Reuse established solutions. Do not migrate libraries or reorganise unrelated code just to match these standards. Run relevant checks and report exactly what was and was not verified.
