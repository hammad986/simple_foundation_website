# HopeBridge Foundation

A modern, fully static nonprofit demo website. Visitors can learn about the organization, explore projects, events, and blog posts, and submit contact/volunteer/donate forms (client-side only — no backend).

## Run & Operate

- **Frontend** — `PORT=24109 BASE_PATH=/ pnpm --filter @workspace/hopebridge run dev` (workflow: `artifacts/hopebridge: web`)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm --filter @workspace/hopebridge run build` — production build (output: `artifacts/hopebridge/dist/public/`)

## Stack

- pnpm workspaces, Node.js 20, TypeScript 5.9
- React 19 + Vite 7
- Tailwind CSS v4
- shadcn/ui + Radix UI (accessible headless components)
- Framer Motion (page transitions & scroll animations)
- React Hook Form + Zod (client-side form validation)
- Wouter (client-side routing)
- next-themes (dark/light mode)

## Where things live

- `artifacts/hopebridge/src/pages/` — all frontend pages (Home, About, Projects, ProjectDetail, Events, Blog, BlogDetail, Gallery, Donate, Volunteer, Contact, NotFound)
- `artifacts/hopebridge/src/data/mockData.ts` — all static site content (projects, blog posts, events, team, testimonials, stats)
- `artifacts/hopebridge/src/components/layout/` — Navbar, Footer, PageTransition
- `artifacts/hopebridge/src/components/ui/` — shadcn/ui components
- `artifacts/hopebridge/src/App.tsx` — router + theme provider

## Architecture

- Fully static — no API server, no database, no backend dependencies.
- All form submissions (Contact, Volunteer, Donate) are handled client-side: validated with Zod + React Hook Form, then show a local success state. Nothing is persisted or sent anywhere.
- All site content lives in `mockData.ts`. Editing that file is the primary way to customise text, images, and data.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Tailwind v4 is used — config is via CSS `@theme` tokens in `src/index.css`, not `tailwind.config.js`.
- The apostrophe in string literals (`people's`) must use double-quote strings or `&apos;` — single-quote strings break the TypeScript parser.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
