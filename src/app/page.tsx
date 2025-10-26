import Link from "next/link";

import { buttonClasses } from "@/components/ui/button";

const features = [
  {
    title: "Authentication",
    description:
      "Secure sign-in with NextAuth, credential-based login, optional Google OAuth, and route protection out of the box.",
  },
  {
    title: "Database & ORM",
    description:
      "PostgreSQL schema powered by Prisma with migrations, seeded demo data, and a ready-to-use Item model.",
  },
  {
    title: "UI & Forms",
    description:
      "Tailwind CSS styling with a responsive layout, dark mode toggle, and React Hook Form + Zod validation utilities.",
  },
  {
    title: "Billing",
    description:
      "Stripe test-mode checkout flow and webhook handler to help you start charging customers immediately.",
  },
];

const stack = [
  "Next.js 14 (App Router)",
  "TypeScript",
  "Tailwind CSS",
  "Prisma & PostgreSQL",
  "NextAuth",
  "Stripe",
  "Docker",
];

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="flex flex-col items-center gap-6 text-center">
        <span className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium uppercase tracking-wide text-neutral-600 dark:border-neutral-800 dark:text-neutral-300">
          BlackboxAI Starter
        </span>
        <h1 className="max-w-3xl text-4xl font-semibold text-neutral-900 dark:text-neutral-50 sm:text-5xl">
          Build secure, monetizable SaaS with confidence.
        </h1>
        <p className="max-w-2xl text-base text-neutral-600 dark:text-neutral-300 sm:text-lg">
          A production-ready Next.js starter with authentication, data modeling, billing, and developer DX so you can ship features faster.
        </p>
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/auth/sign-up"
            className={buttonClasses({ variant: "primary", size: "lg" })}
          >
            Create an account
          </Link>
          <Link
            href="/dashboard"
            className={buttonClasses({ variant: "ghost", size: "lg" })}
          >
            View dashboard
          </Link>
        </div>
      </section>

      <section id="features" className="grid gap-6 md:grid-cols-2">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-950"
          >
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              {feature.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-300">
              {feature.description}
            </p>
          </div>
        ))}
      </section>

      <section
        id="stack"
        className="rounded-2xl border border-neutral-200 bg-gradient-to-br from-white to-neutral-100 p-8 shadow-sm dark:border-neutral-800 dark:from-neutral-950 dark:to-neutral-900"
      >
        <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">
          Modern stack, batteries included
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-neutral-600 dark:text-neutral-300">
          Everything is configured for local development, containerization, and Vercel deployments. Update your
          environment variables, run the Prisma migrations, and you&apos;re ready to ship.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-neutral-300 px-4 py-1 text-xs font-medium uppercase tracking-wide text-neutral-600 dark:border-neutral-700 dark:text-neutral-300"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
            Fast local bootstrap
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-neutral-600 dark:text-neutral-300">
            <li>1. Copy <code className="rounded bg-neutral-100 px-1 py-0.5 dark:bg-neutral-900">.env.example</code> → <code className="rounded bg-neutral-100 px-1 py-0.5 dark:bg-neutral-900">.env.local</code></li>
            <li>2. Run <code className="rounded bg-neutral-100 px-1 py-0.5 dark:bg-neutral-900">npm install</code> &amp; <code className="rounded bg-neutral-100 px-1 py-0.5 dark:bg-neutral-900">npm run prisma:migrate</code></li>
            <li>3. Start dev server with <code className="rounded bg-neutral-100 px-1 py-0.5 dark:bg-neutral-900">npm run dev</code></li>
          </ul>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
            Deploy with confidence
          </h3>
          <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300">
            Ready for Vercel deployments with server-side rendering, Stripe webhooks, and a Docker setup for parity
            across environments.
          </p>
          <Link
            href="https://vercel.com/docs" 
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center text-sm font-semibold text-neutral-900 underline-offset-4 transition hover:underline dark:text-neutral-100"
          >
            Review deployment guide
          </Link>
        </div>
      </section>
    </div>
  );
}
