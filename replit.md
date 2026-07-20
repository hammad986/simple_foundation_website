# HopeBridge Foundation

A nonprofit/charity web platform for the HopeBridge Foundation — lets visitors learn about the organization, donate, volunteer, explore projects/events/blog posts, and contact the team.

## Run & Operate

- **Frontend** — `PORT=24109 BASE_PATH=/ pnpm --filter @workspace/hopebridge run dev` (workflow: `artifacts/hopebridge: web`)
- **API server** — `PORT=8080 pnpm --filter @workspace/api-server run dev` (workflow: `artifacts/api-server: API Server`)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `DATABASE_URL` is pre-provisioned by Replit — no setup needed

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/db/src/schema/` — DB tables: `contacts.ts`, `volunteers.ts`, `donations.ts`
- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth for all API contracts)
- `lib/api-client-react/src/generated/` — auto-generated React Query hooks (do not edit)
- `lib/api-zod/src/generated/` — auto-generated Zod validators (do not edit)
- `artifacts/hopebridge/src/pages/` — all frontend pages
- `artifacts/hopebridge/src/data/mockData.ts` — static mock data used by pages not yet wired to the API
- `artifacts/api-server/src/routes/` — Express route handlers

## Architecture decisions

- OpenAPI-first: `lib/api-spec/openapi.yaml` drives both the React Query client and Zod schemas via Orval codegen. Run codegen after every spec change.
- All form submissions (Contact, Volunteer, Donate) persist to PostgreSQL via the API server — no client-side-only state.
- Pages (Projects, Blog, Events, Gallery, Home) still use `mockData.ts` — a future task can move them to the database.
- The `zod/v4` sub-path is used in DB schema files; the root `zod` import is v3. Orval-generated code uses root `zod`. Do not add `format: email` to the OpenAPI spec — it generates `zod.email()` which fails with v3.

## Product

Multi-page charity website with: Home, About, Projects, Events, Blog, Gallery, Contact (persisted), Volunteer applications (persisted), Donations (persisted). Dark/light theme, responsive design, Framer Motion transitions.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
