# Development

## Setup

Install all workspace dependencies from the repository root:

```bash
npm install
```

Copy `.env.example` to `.env.local` and supply `DATABASE_URL` and `DATABASE_URL_UNPOOLED`. The environment file remains at the workspace root and must never be committed.

## Local applications

```bash
npm run dev:player  # http://localhost:5173
npm run dev:admin   # http://localhost:5174
npm run dev         # both applications
```

The player uses the pooled Neon URL for runtime authentication and the unpooled URL for migrations. Run `npm run db:migrate` after a schema change. The admin foundation does not connect directly to Neon and does not expose privileged APIs.

## Validation

```bash
npm run typecheck
npm run lint
npm run build
npm run test:auth-validation
```

`npm run build` validates shared packages and creates independent production builds in `apps/player/dist` and `apps/admin/dist`.

## Dependency boundaries

- Keep Framework7 and React 18 changes within `apps/player`.
- Keep Cladd, React 19, and Tailwind CSS 4 within `apps/admin`.
- Put browser-safe contracts and helpers in `packages`; never put secrets there.
- Player and admin sessions, endpoints, roles, and authorization checks must remain separate.
