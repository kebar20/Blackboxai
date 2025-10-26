# BlackboxAI Full-Stack Scaffold

A production-ready Next.js 14 starter that bundles TypeScript, Tailwind CSS, Prisma/PostgreSQL, NextAuth, Stripe billing, Docker, and developer tooling to help you launch secure SaaS products fast.

## Key Features

- **Next.js 14 App Router** with typed routes, server components, and an opinionated project structure under `src/`.
- **Authentication with NextAuth** using Prisma adapter, email/password credentials (bcrypt), optional Google OAuth, and protected routes via middleware.
- **Prisma ORM** models for users, accounts, sessions, verification tokens, items, and billing events with ready-to-run migrations and a seed script.
- **Stripe (test mode)** checkout session creator and webhook handler for verifying events and storing billing activity.
- **Tailwind CSS UI** with dark-mode toggle, responsive layout, reusable form inputs, and React Hook Form + Zod validation.
- **Docker & docker-compose** for local production parity (app + Postgres) and Node 20-alpine deployment image.
- **Developer DX**: TypeScript, ESLint, Prettier, Husky + lint-staged, `.editorconfig`, `.nvmrc`, and detailed README documentation.

## Tech Stack

| Layer          | Tools |
| -------------- | ----- |
| Framework      | Next.js 14, React 19 |
| Language       | TypeScript |
| Styling        | Tailwind CSS 4, next-themes |
| Forms & Validation | React Hook Form, Zod |
| Authentication | NextAuth (Credentials + optional Google) |
| Database/ORM   | Prisma, PostgreSQL |
| Payments       | Stripe (checkout + webhook) |
| Container      | Docker, docker-compose |

## Getting Started (Local)

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Copy environment variables**
   ```bash
   cp .env.example .env.local
   ```
3. **Run Prisma migrations** (requires a PostgreSQL instance reachable via `DATABASE_URL`)
   ```bash
   npm run prisma:migrate
   ```
4. *(Optional)* Seed demo data (creates a demo user and sample items)
   ```bash
   SEED_DEMO_DATA=true npm run prisma:seed
   ```
5. **Start the dev server**
   ```bash
   npm run dev
   ```

Visit [http://localhost:3000](http://localhost:3000) to explore the landing page, auth flows, dashboard, item CRUD, and Stripe checkout (test mode).

## Docker Workflow

```bash
# Build images and start app + PostgreSQL
docker-compose up --build
```

The app is available on `http://localhost:3000` and connects to the bundled PostgreSQL container. Hot reload works thanks to the mounted volume.

## Prisma & Database

- Schema lives at `prisma/schema.prisma`.
- Initial migration: `prisma/migrations/202410262200_init`.
- Generate client: `npm run prisma:generate`.
- Apply migrations: `npm run prisma:migrate` (runs `prisma migrate dev`).
- Seed data (guarded by `SEED_DEMO_DATA=true`): `npm run prisma:seed`.

## Authentication

- Credentials (email + password) are hashed with bcrypt and stored in `User.hashedPassword`.
- Google OAuth is automatically enabled when `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are defined.
- Protected routes (`/dashboard`, `/items`, and nested paths) are enforced via `middleware.ts` and server-side helpers.
- `app/api/register` creates new users; NextAuth handles sign-in at `app/api/auth/[...nextauth]`.

## Stripe Integration

- Checkout session route: `app/api/stripe/checkout` (test product for $9).
- Webhook route: `app/api/webhooks/stripe` verifies signatures and stores events in the `BillingEvent` table.
- Client checkout button uses `@stripe/stripe-js` to redirect to Stripe Checkout when publishable keys are configured, with a URL fallback.
- Success and cancel pages live under `/dashboard/checkout/success` and `/dashboard/checkout/cancel`.

### Local Webhook Testing

Use the Stripe CLI:
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```
Set the generated signing secret as `STRIPE_WEBHOOK_SECRET`.

## Environment Variables

Copy `.env.example` and adjust values for your environment. The key variables are:

| Variable | Description |
| -------- | ----------- |
| `DATABASE_URL` | PostgreSQL connection string (Prisma). |
| `NEXTAUTH_URL` | Base URL for NextAuth (e.g., `http://localhost:3000`). |
| `NEXTAUTH_SECRET` | Random string for NextAuth encryption. |
| `STRIPE_SECRET_KEY` | Stripe test secret key for server-side API calls. |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe test publishable key for client-side checkout. |
| `STRIPE_WEBHOOK_SECRET` | Secret from Stripe CLI/dashboard for webhook verification. |
| `GOOGLE_CLIENT_ID` | (Optional) Google OAuth client ID. |
| `GOOGLE_CLIENT_SECRET` | (Optional) Google OAuth client secret. |
| `SEED_DEMO_DATA` | Set to `true` to enable Prisma seed script. |
| `SEED_DEMO_EMAIL` | (Optional) Email for seeded user. |
| `SEED_DEMO_PASSWORD` | (Optional) Password for seeded user. |

## npm Scripts

| Script | Description |
| ------ | ----------- |
| `npm run dev` | Start Next.js dev server on `0.0.0.0:3000`. |
| `npm run build` | Create production build. |
| `npm run start` | Run production server. |
| `npm run lint` | Run ESLint. |
| `npm run format` | Format files with Prettier. |
| `npm run typecheck` | Run TypeScript compiler in no-emit mode. |
| `npm run prisma:generate` | Generate Prisma client. |
| `npm run prisma:migrate` | Run Prisma migrations (development). |
| `npm run prisma:studio` | Launch Prisma Studio. |
| `npm run prisma:seed` | Execute `prisma/seed.ts` (requires `SEED_DEMO_DATA=true`). |

Husky hooks run `lint-staged` on staged files to keep code quality high.

## Deployment (Vercel)

- Build command: `npm run build`
- Output directory: `.next`
- Install command: `npm install`
- Set required environment variables in the Vercel dashboard (`NEXTAUTH_URL` should reference the Vercel domain).
- Stripe webhook route is compatible with Vercel serverless functions (raw body access via `req.text()`).
- Remember to configure your production database and update `DATABASE_URL` accordingly.

## Project Structure Highlights

```
├── src/
│   ├── app/
│   │   ├── api/… (NextAuth, register, items, Stripe)
│   │   ├── dashboard/… (protected pages + Stripe success/cancel)
│   │   ├── items/ (CRUD UI)
│   │   └── (auth)/auth/… (sign-in/up)
│   ├── components/
│   ├── lib/ (auth helpers, prisma client, stripe)
│   └── types/
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.ts
├── Dockerfile & docker-compose.yml
├── middleware.ts (route protection)
└── .husky/ (pre-commit hooks)
```

Happy shipping!
