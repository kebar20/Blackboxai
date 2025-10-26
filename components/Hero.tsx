import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-24 text-center">
        <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
          Your Next Project Starts Here
        </span>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Build faster with a modern Next.js 14 starter kit.
        </h1>
        <p className="max-w-2xl text-lg text-slate-600">
          Jumpstart your next idea with an opinionated foundation that ships with TypeScript, Tailwind
          CSS, ESLint, Prettier, and ready-to-use components. Customize the placeholder copy with your
          own product messaging.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="mailto:hello@example.com"
            className="rounded-md bg-brand px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-brand-foreground"
          >
            Call to Action
          </a>
          <Link
            href="#features"
            className="text-base font-semibold text-brand transition hover:text-brand-foreground"
          >
            Learn more
          </Link>
        </div>
      </div>
    </section>
  );
}
