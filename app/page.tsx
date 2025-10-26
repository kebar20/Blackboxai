import Hero from '@/components/Hero';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <section id="features" className="border-t border-slate-100 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-3">
          {[
            {
              title: 'Production-ready tooling',
              description:
                'Linting, formatting, and type-checking are wired in so you can focus on building features.'
            },
            {
              title: 'Modern styling defaults',
              description:
                'Tailwind CSS and a cohesive design system help you craft beautiful UIs without friction.'
            },
            {
              title: 'App Router architecture',
              description:
                'Harness the latest Next.js routing, layouts, and data-fetching patterns out of the box.'
            }
          ].map((feature) => (
            <article key={feature.title} className="rounded-lg border border-slate-200 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="pricing" className="bg-slate-50">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-16 text-center">
          <h2 className="text-3xl font-semibold text-slate-900">Pricing that scales with you</h2>
          <p className="max-w-2xl text-base text-slate-600">
            Replace this placeholder copy with your pricing summary. Introduce tiers, value propositions,
            or a link to your billing page when you are ready.
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <span className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
              Starter template · Free
            </span>
            <span className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm text-slate-500">
              Upgrade with your own pricing plans
            </span>
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-slate-100 bg-white">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <h2 className="text-3xl font-semibold text-slate-900">Stay in the loop</h2>
          <p className="mt-4 text-base text-slate-600">
            Invite your audience to reach out or subscribe. Replace this copy with onboarding steps or a
            contact form link.
          </p>
          <a
            href="mailto:hello@example.com"
            className="mt-6 inline-flex items-center justify-center rounded-md bg-brand px-5 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-brand-foreground"
          >
            Contact us
          </a>
        </div>
      </section>
    </div>
  );
}
