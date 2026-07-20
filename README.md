<div align="center">

# 🌉 HopeBridge Foundation

**A full-stack nonprofit web platform — donate, volunteer, and stay connected.**

![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Express](https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Drizzle_ORM-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-workspace-F69220?style=flat-square&logo=pnpm&logoColor=white)

</div>

---

## ✨ Overview

HopeBridge is a production-ready nonprofit website built as a **pnpm monorepo**. It features a polished React frontend with dark/light theming, Framer Motion page transitions, and a live Express API backend that persists contact messages, volunteer applications, and donation records to PostgreSQL.

---

## 🖥️ Pages & Features

| Page | Description |
|------|-------------|
| **Home** | Hero, statistics counter, cause categories, testimonials |
| **About** | Mission, team, timeline, values |
| **Projects** | Program showcase with categories |
| **Events** | Upcoming & past event listings |
| **Blog** | Articles with detail view |
| **Gallery** | Photo gallery |
| **Donate** | Amount picker, impact calculator, 80G PAN support — **saved to DB** |
| **Volunteer** | Application form with skill input — **saved to DB** |
| **Contact** | Contact form with info cards — **saved to DB** |

---

## 🏗️ Architecture

```
hopebridge/                         # pnpm monorepo root
│
├── artifacts/
│   ├── hopebridge/                 # React + Vite frontend  (port 24109)
│   │   └── src/
│   │       ├── pages/              # Route-level page components
│   │       ├── components/         # Shared UI (shadcn/ui + custom)
│   │       └── data/mockData.ts    # Static content (projects, blog, events)
│   │
│   └── api-server/                 # Express 5 API server  (port 8080)
│       └── src/
│           ├── routes/             # contact.ts · volunteer.ts · donate.ts
│           └── lib/logger.ts       # Pino structured logger
│
└── lib/
    ├── api-spec/openapi.yaml       # ⭐ OpenAPI spec — single source of truth
    ├── api-client-react/           # Auto-generated React Query hooks (Orval)
    ├── api-zod/                    # Auto-generated Zod validators (Orval)
    └── db/                         # Drizzle ORM + PostgreSQL schema
        └── src/schema/
            ├── contacts.ts
            ├── volunteers.ts
            └── donations.ts
```

### Data flow

```
Browser Form
    │  react-hook-form + zod validation
    ▼
React Query mutation hook    ←── auto-generated from openapi.yaml
    │  POST /api/...
    ▼
Vite dev proxy  ──►  Express 5 API (port 8080)
                          │  Zod request validation
                          ▼
                      Drizzle ORM
                          │
                          ▼
                      PostgreSQL
```

---

## 🛠️ Tech Stack

### Frontend (`artifacts/hopebridge`)
| Library | Purpose |
|---------|---------|
| React 19 + Vite 7 | UI framework & dev server |
| Tailwind CSS v4 | Utility-first styling |
| shadcn/ui + Radix UI | Accessible component primitives |
| Framer Motion | Page transitions & animations |
| React Query (TanStack) | Server state & API mutations |
| React Hook Form + Zod | Form validation |
| Wouter | Lightweight client-side routing |
| GSAP | Advanced animation sequences |
| next-themes | Dark / light mode |

### Backend (`artifacts/api-server`)
| Library | Purpose |
|---------|---------|
| Express 5 | HTTP server |
| Drizzle ORM | Type-safe PostgreSQL queries |
| drizzle-zod | Auto-derive Zod schemas from tables |
| Pino + pino-http | Structured JSON logging |
| esbuild | Fast production bundling |

### Shared (`lib/`)
| Package | Purpose |
|---------|---------|
| `@workspace/api-spec` | OpenAPI 3.1 spec + Orval config |
| `@workspace/api-client-react` | Generated React Query hooks |
| `@workspace/api-zod` | Generated Zod request/response validators |
| `@workspace/db` | Drizzle client, schema, and push script |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js 20+](https://nodejs.org/)
- [pnpm](https://pnpm.io/) (`npm i -g pnpm`)
- PostgreSQL database (connection string in `DATABASE_URL`)

### Install dependencies

```bash
pnpm install
```

### Set environment variables

```bash
# Required
DATABASE_URL=postgresql://user:password@host:5432/dbname

# Optional
SESSION_SECRET=your-session-secret
```

### Push the database schema

```bash
pnpm --filter @workspace/db run push
```

### Run in development

```bash
# Terminal 1 — API server (port 8080)
PORT=8080 pnpm --filter @workspace/api-server run dev

# Terminal 2 — Frontend (port 24109, proxies /api → 8080)
PORT=24109 BASE_PATH=/ pnpm --filter @workspace/hopebridge run dev
```

Open [http://localhost:24109](http://localhost:24109).

---

## 📡 API Reference

All endpoints are prefixed with `/api`. Full spec: [`lib/api-spec/openapi.yaml`](lib/api-spec/openapi.yaml)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/healthz` | Health check |
| `POST` | `/api/contact` | Save a contact message |
| `POST` | `/api/volunteer` | Submit a volunteer application |
| `POST` | `/api/donate` | Record a donation |

### Example — Submit a donation

```bash
curl -X POST http://localhost:8080/api/donate \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Rahul Sharma",
    "email": "rahul@example.com",
    "phone": "9876543210",
    "amount": 5000,
    "donationType": "onetime",
    "cause": "Education",
    "panNumber": "ABCDE1234F"
  }'
```

```json
{
  "success": true,
  "message": "Thank you for your generous donation! A tax receipt will be sent to your email.",
  "id": 1
}
```

---

## 🗄️ Database Schema

```sql
-- Contact form submissions
contacts (id, name, email, subject, message, created_at)

-- Volunteer applications
volunteers (id, name, email, phone, city, skills, message, created_at)

-- Donation records
donations (id, name, email, phone, pan_number, amount,
           donation_type, cause, created_at)
```

---

## 🔧 Developer Scripts

```bash
# Typecheck all packages
pnpm run typecheck

# Build all packages
pnpm run build

# Regenerate API client & Zod schemas from OpenAPI spec
pnpm --filter @workspace/api-spec run codegen

# Push DB schema changes to development database
pnpm --filter @workspace/db run push
```

---

## ⚠️ Gotchas

- **Never add `format: email` to `openapi.yaml`** — Orval generates `zod.email()` which breaks under the root `zod` v3 import. The frontend already validates emails with `z.string().email()`.
- **Always run codegen after editing `openapi.yaml`** — the generated files in `lib/api-client-react/src/generated/` and `lib/api-zod/src/generated/` must stay in sync with the spec.
- **DB schema is the source of truth for types** — `drizzle-zod` derives insert schemas directly from the Drizzle table definitions in `lib/db/src/schema/`.
- **Vite proxies `/api` to port 8080** — both services must be running in development for form submissions to work.

---

## 📁 Project Structure (full)

```
.
├── artifacts/
│   ├── api-server/          Express 5 API
│   ├── hopebridge/          React + Vite frontend
│   └── mockup-sandbox/      Design prototyping sandbox
├── lib/
│   ├── api-client-react/    Generated React Query client
│   ├── api-spec/            OpenAPI 3.1 spec + Orval config
│   ├── api-zod/             Generated Zod validators
│   └── db/                  Drizzle ORM schema + client
├── scripts/                 Post-merge setup scripts
├── pnpm-workspace.yaml      Workspace + catalog configuration
├── tsconfig.base.json       Shared TypeScript config
└── README.md
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes and run `pnpm run typecheck`
4. Commit: `git commit -m 'feat: add your feature'`
5. Push and open a Pull Request

---

## 📄 License

MIT © HopeBridge Foundation

---

<div align="center">
  <sub>Built with ❤️ to bridge hope across communities.</sub>
</div>
