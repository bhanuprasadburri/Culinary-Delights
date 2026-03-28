# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   ├── api-server/         # Express API server
│   └── culinary-delights/  # React + Vite restaurant website
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## Culinary Delights Website (`artifacts/culinary-delights`)

A full restaurant website built with React + Vite + Tailwind CSS.

### Pages

- `/` — Home page with hero, specials, features, about section
- `/menu` — Full menu with sidebar category filter
- `/order` — Order page with search, category tabs, cart
- `/payment` — Checkout with delivery details & payment method selection
- `/reservation` — Table booking form with advance payment
- `/login` — Login page with validation
- `/signup` — Signup page with validation
- `/contact` — Contact form with info cards and map

### Key features

- **Cart state** persisted with zustand + localStorage
- **Fully connected** navigation with wouter routing
- **Form validation** on all form pages
- **Responsive** mobile-first design
- **Warm amber/teal** color scheme matching restaurant branding

### Running

- Dev: `pnpm --filter @workspace/culinary-delights run dev`
