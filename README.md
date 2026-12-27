<<<<<<< HEAD
# merlin-atelier
high fashion online retail store
=======
# merlin-atelier
high fashion online retail store

A modern eCommerce storefront built with Next.js 16, TypeScript, Tailwind CSS v4, Better Auth, Drizzle ORM, and PostgreSQL via Neon serverless.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org) (App Router, TypeScript)
- **Styling:** [Tailwind CSS](https://tailwindcss.com) v4
- **Auth:** [Better Auth](https://www.better-auth.com) (email/password, session-based)
- **ORM:** [Drizzle ORM](https://orm.drizzle.team) with [drizzle-kit](https://orm.drizzle.team/kit-docs/overview) for migrations
- **Database:** PostgreSQL via [Neon](https://neon.tech) serverless driver

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Copy the example env file and fill in your values:

```bash
cp .env.example .env.local
```

- `DATABASE_URL` — your Neon connection string (Neon dashboard → Connection Details)
- `BETTER_AUTH_SECRET` — a random 32+ character string (generate with `openssl rand -base64 32`)
- `BETTER_AUTH_URL` — your app URL (defaults to `http://localhost:3000`)

### 3. Push the database schema

```bash
npm run db:push
```

This creates all tables in your Neon database. For incremental schema changes, use `db:generate` + `db:migrate` instead.

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── (auth)/
│   │   ├── sign-in/page.tsx    # Sign-in page
│   │   └── sign-up/page.tsx    # Sign-up page
│   ├── api/auth/[...all]/route.ts  # Better Auth route handler
│   ├── layout.tsx
│   └── page.tsx
├── db/
│   ├── index.ts                # Drizzle client (Neon HTTP driver)
│   └── schema/
│       ├── auth.ts             # Better Auth tables (user, session, account, verification)
│       ├── ecommerce.ts        # Store tables (product, category, cart, order, variants)
│       └── index.ts            # Schema barrel export
├── lib/
│   └── auth/
│       ├── index.ts            # Better Auth server instance
│       ├── client.ts           # Better Auth React client
│       └── server.ts           # getSession / requireSession helpers
└── middleware.ts               # Route protection (example commented out)
```

## Database Schema

Auth tables follow [Better Auth's required structure](https://www.better-auth.com/docs/concepts/database). Commerce tables include:

- `category` — hierarchical product categories
- `product` — products with pricing, inventory, images, tags
- `product_variant` — size/color/etc. variants with per-variant pricing and stock
- `cart` / `cart_item` — per-user or per-guest carts
- `order` / `order_item` — orders with status tracking, addresses, totals
- `order_status` enum — pending → confirmed → processing → shipped → delivered, plus cancelled/refunded

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npm run db:push` | Push schema to database (quick sync) |
| `npm run db:generate` | Generate migration files |
| `npm run db:migrate` | Apply migrations |
| `npm run db:studio` | Open Drizzle Studio |

## Next Steps

- Enable social providers in `src/lib/auth/index.ts` (GitHub/Google stubs are ready to uncomment)
- Build out product listing/detail pages using the schema in `src/db/schema/ecommerce.ts`
- Add cart logic and checkout flow
- Configure `src/middleware.ts` to protect account/checkout routes
>>>>>>> 5f09124 (f(6): replace mock product data with PostgreSQL + Drizzle ORM)
