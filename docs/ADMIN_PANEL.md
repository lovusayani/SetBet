# Admin Panel

The admin panel lives in `apps/admin` and runs independently on port 5174. It is a desktop-first, responsive management shell built with React 19, TypeScript, Vite, Cladd, Lucide React, and custom CSS.

## Routes

- `/` — Dashboard
- `/users` — Users
- `/results` — Results Management
- `/games` — Games
- `/transactions` — Wallet / Transactions
- `/notifications` — Notifications
- `/settings` — Settings
- `/admin-users` — Admin Users
- `/audit-logs` — Audit Logs

All routes are placeholders for future business workflows. The shell includes navigation, filtering/table patterns, status indicators, responsive behavior, and persisted dark/light themes.

## Security foundation

Admin access uses `AdminIdentity`, `AdminRole`, and `AdminPermission` contracts from `shared-types`. Protected routes check explicit permissions. The current “secure UI preview” uses admin-only session storage so the shell can be reviewed before a real admin auth API exists; it does not call Neon, trust player cookies, or authorize any privileged operation.

Production work must add a server-side `/api/admin/auth` flow, admin account storage, secure HTTP-only admin sessions, CSRF controls where appropriate, audit capture, and server-enforced permission checks. Client route guards are a usability layer, not the security boundary.
