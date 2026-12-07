<div align="center">

# 🌉 HopeBridge Foundation

**A modern, fully static nonprofit demo website built with React + Vite.**

![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?style=flat-square&logo=framer&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-workspace-F69220?style=flat-square&logo=pnpm&logoColor=white)

</div>

---

## ✨ Overview

HopeBridge is a **fully static demo website** for a nonprofit foundation. No backend, no database — everything runs in the browser. It showcases a complete multi-page charity site with smooth animations, dark/light theming, responsive layouts, and interactive UI components.

---

## 🖥️ Pages

| Page | What's on it |
|------|-------------|
| **Home** | Hero banner, animated stats counter, cause grid, testimonial carousel |
| **About** | Mission statement, team profiles, organization timeline |
| **Projects** | Program showcase with category filtering |
| **Events** | Upcoming & past events with date/location cards |
| **Blog** | Article listing + full article detail view |
| **Gallery** | Photo grid with lightbox |
| **Donate** | Preset & custom amount picker, impact calculator, donation type toggle |
| **Volunteer** | Application form with skill input and success state |
| **Contact** | Contact form with info cards and a stylized map |

---

## 🛠️ Tech Stack

| Library | Purpose |
|---------|---------|
| **React 19** | UI framework |
| **Vite 7** | Dev server & bundler |
| **TypeScript 5.9** | Type safety |
| **Tailwind CSS v4** | Utility-first styling |
| **shadcn/ui + Radix UI** | Accessible headless components |
| **Framer Motion** | Page transitions & scroll animations |
| **React Hook Form + Zod** | Client-side form validation |
| **Wouter** | Lightweight client-side routing |
| **GSAP** | Advanced animation sequences |
| **next-themes** | Dark / light mode toggle |
| **Lucide React** | Icon library |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js 20+](https://nodejs.org/)
- [pnpm](https://pnpm.io/) — `npm i -g pnpm`

### Install & run

```bash
# Install all workspace dependencies
pnpm install

# Start the dev server (opens at http://localhost:24109)
PORT=24109 BASE_PATH=/ pnpm --filter @workspace/hopebridge run dev
```

### Build for production

```bash
pnpm --filter @workspace/hopebridge run build
# Output: artifacts/hopebridge/dist/public/
```

### Typecheck

```bash
pnpm run typecheck
```

---

## 📁 Project Structure

```
artifacts/hopebridge/
├── public/                 Static assets (images, icons)
├── src/
│   ├── pages/              One file per route
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── ProjectDetail.tsx
│   │   ├── Events.tsx
│   │   ├── Blog.tsx
│   │   ├── BlogDetail.tsx
│   │   ├── Gallery.tsx
│   │   ├── Donate.tsx
│   │   ├── Volunteer.tsx
│   │   └── Contact.tsx
│   ├── components/
│   │   ├── layout/         Navbar, Footer, PageTransition
│   │   └── ui/             shadcn/ui components
│   ├── data/
│   │   └── mockData.ts     All static content (projects, blog, events, team…)
│   ├── App.tsx             Router + theme provider
│   ├── main.tsx            React entry point
│   └── index.css           Global styles + Tailwind config
├── vite.config.ts
└── index.html
```

---

## 🎨 Customisation

All site content lives in one file — **`src/data/mockData.ts`**. Edit it to change:

- Cause categories and descriptions
- Statistics (lives impacted, volunteers, projects, states)
- Testimonials and team profiles
- Blog posts and events
- Project listings

Colours and typography are set via Tailwind CSS variables in `src/index.css`.

---

## 📄 License

MIT © HopeBridge Foundation

---

<div align="center">
  <sub>Built to bridge hope across communities. 🌏</sub>
</div>

---

*Founder of [PaperPlanePDF.me](https://paperplanepdf.me), an advanced PDF editor. Use it for free without signing in; some advanced features require an account, with 10 free OCR/AI uses per day.*
