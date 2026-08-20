# Player App

The existing player application lives in `apps/player` and runs independently on port 5173. The workspace move preserves its Framework7 React structure and visual behavior.

Preserved functionality includes Neon registration and login, HTTP-only sessions, validation, dark/light themes, homepage, shared top bar, bottom navigation, animated sidebar, profile, settings, and all Kolkata FF routes.

The player Vite config loads the root `.env.local` for its server-only auth plugin. Database credentials are not exposed through `import.meta.env` or shared frontend packages. Migrations and auth validation remain available through root commands.

Player code continues to follow mobile-first safe-area behavior and the established Aureum design tokens. Admin dependencies and admin authorization must not be imported into this application.
