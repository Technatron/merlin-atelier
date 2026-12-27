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

### 4. Seed the database

```bash
node src/db/seed.js
```

This creates categories and products from the seed script.

### 5. Run the dev server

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
│   ├── homepage/
│   ├── products/
│   │   └── [slug]/page.tsx     # Product detail page with dynamic routes
│   ├── layout.tsx
│   └── page.tsx                 # Homepage with featured products
├── db/
│   ├── index.ts                 # pg Pool client
│   ├── products.ts              # Database query layer for products
│   └── schema/
│       ├── auth.ts              # Better Auth tables (user, session, account, verification)
│       └── ecommerce.ts         # v1 minimal schema: product, category
├── lib/
│   └── auth/
│       ├── index.ts             # Better Auth server instance
│       ├── client.ts            # Better Auth React client
│       └── server.ts            # getSession / requireSession helpers
├── data/
│   └── products.ts              # Data mapping layer (snake_case → camelCase)
├── components/
│   └── ProductCard.tsx          # Fixed: includes Link to product detail page
└── middleware.ts                # Route protection (example commented out)
```

## Database Schema

Auth tables follow [Better Auth's required structure](https://www.better-auth.com/docs/concepts/database). Commerce tables v1 minimal schema:

- `category` — product categories with name, slug, description, image
- `product` — products with pricing, inventory, images, category_id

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

## Key Implementation Notes

- **PostgreSQL Connection:** Uses `pg` Pool directly with raw SQL queries (Neon serverless driver compatible)
- **Data Flow:** Database → raw SQL queries (`src/db/products.ts`) → mapping layer (`src/data/products.ts`) → React components
- **Static Generation:** Product routes use `generateStaticParams` for SSG with DB-sourced slugs
- **Product Card Navigation:** Wrapping with `<Link>` enables product detail page traversal