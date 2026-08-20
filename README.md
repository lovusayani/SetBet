# SetBet

SetBet is an npm-workspace repository containing the Aureum player application, a separate administration console, and shared frontend contracts.

## Applications

- `apps/player` — existing mobile-first Framework7 React player application on `http://localhost:5173`.
- `apps/admin` — desktop-first React, Vite, and Cladd administration foundation on `http://localhost:5174`.

## Shared packages

- `packages/shared-types` — cross-application TypeScript contracts, including admin roles and permissions.
- `packages/api-client` — browser-safe request helpers with no server credentials.
- `packages/shared-config` — public application constants and API path names.

## Quick start

```bash
npm install
npm run dev
```

Run one application with `npm run dev:player` or `npm run dev:admin`. Run all validation with `npm run typecheck`, `npm run lint`, and `npm run build`.

See [Player App](docs/PLAYER_APP.md), [Admin Panel](docs/ADMIN_PANEL.md), and [Development](docs/DEVELOPMENT.md) for details.
