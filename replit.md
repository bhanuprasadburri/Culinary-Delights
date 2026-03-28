# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server
│   └── culinary-delights/  # React + Vite restaurant website
├── lib/
└── pnpm-workspace.yaml
```

## Culinary Delights Website (`artifacts/culinary-delights`)

A full restaurant website built with React + Vite + Tailwind CSS.

### Pages

- `/` — Home: hero, category browser, today's specials, about teaser, testimonials, CTA banner
- `/order` (or `/menu`) — Combined Menu + Order: sidebar categories, search, veg/non-veg filter, item cards, sliding cart drawer
- `/payment` — Professional checkout: delivery form, 4 payment methods, coupon codes, GST calculation, order summary
- `/reservation` — 3-step table booking wizard: personal details → date/time/table selection → confirm & pay
- `/about` — Full about page: story, values, chef team, milestone timeline, awards
- `/profile` — User profile: tabbed view (Overview, Orders, Reservations, Favourites, Settings), editable info modal
- `/login` — Login with validation
- `/signup` — Signup with validation
- `/contact` — Contact form with map

### Key features

- **Cart state** persisted with zustand + localStorage
- **Fully connected** navigation (Home, Order & Menu, Book Table, About, Contact, Profile icon)
- **Form validation** on all form pages
- **Responsive** mobile-first design
- **Warm amber/teal** color scheme (amber-400 + #1a2530 + #2b4a42)
- **3-step reservation wizard** with real-time price summary
- **Cart drawer** with free delivery threshold, coupon codes

### Running

- Dev: `pnpm --filter @workspace/culinary-delights run dev`
