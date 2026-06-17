# Velqo AI 2.0

AI-powered marketing automation platform for Bangladeshi e-commerce businesses — automates WhatsApp, Facebook, Instagram, AI Chatbot, Banner design, Orders, and AI Auditor dashboards.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm --filter @workspace/web-app run dev` — run the frontend (port assigned by workflow)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Wouter (routing) + Framer Motion (animations)
- Styling: Tailwind CSS v4, dark purple/neon theme
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/web-app/src/pages/Landing.tsx` — main landing page
- `artifacts/web-app/src/pages/dashboards/` — WhatsApp, Facebook, Instagram, Chatbot, Banner, Orders, Auditor dashboards
- `artifacts/web-app/src/pages/TikTokDashboard.tsx` — TikTok dashboard
- `artifacts/web-app/src/pages/YouTubeDashboard.tsx` — YouTube dashboard
- `artifacts/web-app/src/components/DashboardLayout.tsx` — shared sidebar layout
- `artifacts/web-app/src/components/FloatingChatbot.tsx` — floating chat widget
- `artifacts/web-app/src/index.css` — global styles and CSS variables
- `artifacts/web-app/src/assets/` — velqo-logo.png, velqo-robot.jpeg
- `lib/api-spec/openapi.yaml` — API contract source of truth
- `lib/db/src/schema/` — database schema

## Architecture decisions

- Frontend-only app (no backend API calls yet) — all dashboards use local state with mock data
- Dark theme using raw CSS variables (not HSL) — `#0a0a0f` background, purple `#8b5cf6` primary
- Wouter used for routing (lightweight, no React Router dependency)
- Lazy-loaded pages via `React.lazy` + `Suspense` for fast initial load
- Bengali (Bangla) language UI throughout — target market is Bangladeshi e-commerce sellers

## Product

- Landing page with hero, feature cards, pricing, testimonials
- WhatsApp Automation dashboard (keywords, auto-reply, templates, stats)
- Facebook dashboard
- Instagram dashboard
- AI Chatbot dashboard
- Banner Designer dashboard
- Orders dashboard
- AI Auditor dashboard
- TikTok dashboard
- YouTube dashboard
- Floating chatbot widget on all pages

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Bengali text is used throughout the UI — don't replace it with English
- The logo (velqo-logo.jpeg) and robot mascot (velqo-robot.jpeg) are in `src/assets/`
- Dashboards use inline styles (not Tailwind classes) for the custom dark theme

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
