# Next.js E-Commerce Assignment 
**What’s included**
- Next.js 14 (App Router) project scaffold
- API routes under `pages/api/products` that use MongoDB (with fallback to `data/products.json`)
- Home page (SSG), Product pages (ISR), Dashboard (SSR), Admin (CSR), Recommendations (Server Component)
- `.env.example` for `MONGO_URI` and `ADMIN_KEY`

## Quick start
1. Copy `.env.example` to `.env.local` and set `MONGO_URI` and `ADMIN_KEY`.
2. Install & run:
```bash
npm install
npm run dev
```
3. Open http://localhost:3000

## Rendering strategies used
- `/` (Home) — SSG (build time)
- `/products/[slug]` — ISR (revalidate every 60s)
- `/dashboard` — SSR (always dynamic)
- `/admin` — CSR (client-side fetching)
- `/recommendations` — Server Component (example)

## Notes
- API routes expect a MongoDB connection if `MONGO_URI` is provided; otherwise they use `data/products.json`.
- Admin POST/PUT require header `x-admin-key` matching `ADMIN_KEY`.

Include your name/date before submission.

