# Architecture

SetBet is an npm workspace with independently runnable player and admin frontends plus browser-safe shared packages.

```text
apps/
  player/          Framework7 React player PWA and local player auth API plugin
  admin/           React + Vite + Cladd administration console
packages/
  shared-types/    Shared TypeScript interfaces, roles, and permissions
  api-client/      Credential-safe HTTP client helpers
  shared-config/   Public constants and endpoint names
docs/              Product, architecture, design, and workflow documentation
```

## Player boundary

`apps/player` preserves the original application architecture. `src/main.tsx` bootstraps Framework7; pages, routes, UI components, themes, navigation, and Kolkata FF screens remain within the player workspace. Its Vite development plugin exposes `/api/auth`, while `server/auth.ts` performs scrypt password and Neon session operations on the server side. The workspace root `.env.local` is loaded only by player tooling and is never bundled into browser code.

## Admin boundary

`apps/admin` is a separate React 19 application using Cladd and Tailwind CSS 4 as required by Cladd, with custom Aureum administration tokens layered on top. It has a desktop-first responsive shell, lightweight history routing, dark/light themes, and placeholders for each management area.

Admin authorization is intentionally separate from player authorization. `AdminAuthProvider` uses an admin-specific session key for the UI preview, `ProtectedAdminRoute` enforces permission contracts, and admin API paths are namespaced under `/api/admin`. The preview identity is not production authentication and grants no server capability.

## Shared boundaries

Shared packages may contain public contracts and browser-safe helpers only. Database URLs, password logic, session signing, and privileged operations must remain in server-side modules. Neither frontend may import the Neon connection string.

## Database

Neon PostgreSQL remains the database. Existing player schema migrations stay in `apps/player/server/schema.sql` and run through the root `npm run db:migrate` command. No admin database schema or privileged API is introduced in this foundation phase.
