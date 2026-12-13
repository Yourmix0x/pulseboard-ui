# Pulseboard UI

A modern operational telemetry, system status, and team pulse UI showcase built with **Next.js 16**, **Tailwind CSS v4**, **shadcn/ui** (`@base-ui/react`), **Framer Motion**, and **Lenis** smooth scrolling.

## Routes

- **`/`** — Landing page with hero, interactive workspace preview (`Overview`, `Services`, `Incidents`), metrics strip, capabilities grid, and early-access CTA.
- **`/dashboard`** — Interactive operations overview with time-range switching (`1h` / `24h` / `7d`), service health filtering, and a live team pulse feed (no auth required).
- **`/status`** — Public system status page with 30-day uptime bars and recent incident updates.

## Tech Stack

- **Framework:** Next.js 16.5 (App Router + Turbopack)
- **UI & Styling:** React 19, Tailwind CSS v4, `@base-ui/react`, `lucide-react`
- **Motion & Scroll:** `framer-motion`, `lenis`
- **Feedback:** `sonner` toasts, `canvas-confetti`

## Project Structure

```text
app/
├── (public)/
│   ├── layout.tsx        # Wraps public routes in PublicLayout
│   ├── page.tsx          # Landing page (/)
│   └── status/page.tsx   # Public status page (/status)
├── (dashboard)/
│   ├── layout.tsx        # Wraps dashboard routes in DashboardLayout
│   └── dashboard/page.tsx
├── globals.css           # Theme tokens, @theme inline, base styles
└── layout.tsx            # Root layout with Geist fonts & Providers
components/
├── landing/              # Hero, metrics strip, features, CTA
└── ui/                   # Reusable UI primitives
layouts/
├── public/               # Public header, footer, shell
└── dashboard/            # Dashboard sidebar, navbar, shell
providers/
├── index.tsx             # MotionConfig, ScrollProvider, Toaster
└── scroll-provider.tsx   # Lenis smooth-scroll provider
hooks/
├── use-confetti.ts
└── use-mobile.ts
```

## Getting Started

Install dependencies and start the development server:

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `bun dev` — Start development server
- `bun run build` — Build production bundle
- `bun run start` — Start production server
- `bun run lint` — Run ESLint
