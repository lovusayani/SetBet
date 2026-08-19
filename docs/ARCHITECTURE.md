# Architecture

`src/main.tsx` bootstraps Framework7 React, initializes the persisted theme, and loads global styles. `src/routes` owns route definitions, `src/pages` owns page-level composition, and `src/components` is grouped by reusable UI domain. The first production-ready primitives live in `components/ui`, with composed navigation, game, wallet, and profile patterns in their domain folders. `src/services` is reserved for API/integration boundaries, `src/store` for shared client state when needed, and `src/types` for shared TypeScript contracts.

`/design-system/` is the isolated visual preview route. It is the place to validate reusable primitives before composing them into product pages.

Authentication presentation is isolated in `LoginPage` and `RegistrationPage`, backed by reusable `AuthLayout` and `AuthField` components. Client-side Zod validation is adapted for React Hook Form in `src/utils/zodResolver.ts`; no authentication service or persistence is present yet.

Vite serves the app and TypeScript project references support separate app and tooling checks. PWA install metadata lives in `public/manifest.webmanifest`; service-worker/offline caching is intentionally deferred.
