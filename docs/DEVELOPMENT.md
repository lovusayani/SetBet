# Development

Install dependencies with `npm install`, then run `npm run dev`. The app is served at `http://localhost:5173`.

Before opening a change, run `npm run typecheck`, `npm run lint`, and `npm run build`. Copy `.env.example` to `.env.local` for local configuration; never commit environment files or secrets.

Authentication uses Neon Postgres through the server-only `DATABASE_URL` (pooled runtime URL) and `DATABASE_URL_UNPOOLED` (migration URL). After adding those values to `.env.local`, run `npm run db:migrate`, then restart `npm run dev`. Passwords are scrypt-hashed and sessions use HTTP-only cookies. Run `npm run test:auth-validation` to verify the shared registration contract, including optional phone handling.
