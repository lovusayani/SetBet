# Architecture

`src/main.tsx` bootstraps Framework7 React, initializes the persisted theme, and loads global styles. `src/routes` owns route definitions, `src/pages` owns page-level composition, and `src/components` is grouped by reusable UI domain. The first production-ready primitives live in `components/ui`, with composed navigation, game, wallet, and profile patterns in their domain folders. `src/services` is reserved for API/integration boundaries, `src/store` for shared client state when needed, and `src/types` for shared TypeScript contracts.

`/design-system/` is the isolated visual preview route. It is the place to validate reusable primitives before composing them into product pages.

The root route now composes the production homepage in `HomePage`, including session-aware welcome content, promotional and game discovery sections, leaderboard/activity surfaces, the application drawer, and shared primary navigation. Game-specific experiences remain routed to placeholders until their individual product phases begin.

Authenticated application screens compose `AppScreen`, which owns the persistent Aureum top bar, animated accordion drawer, and optional bottom navigation. Profile and Settings are production page compositions; theme choice is applied through semantic dark/light tokens and persisted locally. Kolkata FF is implemented as a routed page family under `/kolkata-ff/`, with shared tab navigation for results, single digits, Patti, chart, history, and play instructions.

Authentication presentation is isolated in `LoginPage` and `RegistrationPage`, backed by reusable `AuthLayout` and `AuthField` components. Shared Zod schemas in `src/validation/auth.ts` keep browser and API validation aligned. The Vite development server exposes the local `/api/auth` boundary, with scrypt password hashes and HTTP-only session cookies persisted in Neon Postgres. Schema migrations live in `server/schema.sql`; production hosting for the API remains a deployment-phase decision.

Vite serves the app and TypeScript project references support separate app and tooling checks. PWA install metadata lives in `public/manifest.webmanifest`; service-worker/offline caching is intentionally deferred.
