# Changelog

## 0.4.0 - 2026-08-20

- Restructured SetBet into npm workspaces with independent player and admin applications.
- Moved the existing Framework7 player to `apps/player` without redesigning its routes or behavior.
- Added a React 19, Vite, Cladd, Lucide, and responsive CSS admin shell on port 5174.
- Added protected admin route and role/permission foundations separated from player sessions.
- Added placeholder admin routes for dashboard, users, results, games, transactions, notifications, settings, admin users, and audit logs.
- Added shared types, browser-safe API client helpers, and non-sensitive shared configuration packages.
- Added root commands for running, validating, and building both applications.
- Documented the player, admin, security, development, and workspace boundaries.

## 0.3.0 - 2026-08-20

- Replaced the root placeholder with the Aureum homepage from the approved design reference.
- Added responsive promotions, game discovery, winners, trust, results, drawer, and five-item navigation experiences.
- Connected homepage account details to the authenticated session and wired available actions to application routes.
- Added a shared persistent top bar and an animated, mobile-friendly accordion drawer without a redundant close control.
- Added Profile and Settings screens with persistent dark/light theme selection and theme-aware controls.
- Implemented and connected Kolkata FF live results, single digit, Patti, chart, history, and How To Play screens.

## 0.2.0 - 2026-08-19

- Codified the approved Aureum references into reusable dark/light design tokens and shared UI components.
- Added the `/design-system/` component preview.
- Implemented Login and Registration with React Hook Form, Zod validation, password visibility, terms acknowledgement, and local loading states.

## 0.1.0 - Foundation

- Initialized the React + TypeScript + Vite project.
- Added Framework7 React, routing, theme tokens, glass surfaces, and dark/light theme infrastructure.
- Added PWA manifest, mobile metadata, safe-area-ready viewport, and icon placeholders.
- Added route placeholders for the planned application areas.
- Added linting, type checking, build scripts, Git ignore rules, and project documentation.
