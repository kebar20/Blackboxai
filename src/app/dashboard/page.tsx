import type { Metadata } from "next";
import { formatDistanceToNow } from "date-fns";

import { CheckoutButton } from "@/components/dashboard/checkout-button";
import { requireUser } from "@/lib/auth-helpers";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Dashboard | BlackboxAI",
};

export default async function DashboardPage() {
  const user = await requireUser();

  const [itemsCount, recentItems, billingEvents] = await Promise.all([
    prisma.item.count({ where: { userId: user.id } }),
    prisma.item.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.billingEvent.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  return (
    <div className="space-y-10">
      <section className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-wide text-neutral-500">Welcome back</p>
            <h1 className="mt-2 text-3xl font-semibold text-neutral-900 dark:text-neutral-50">
              {user.name ?? user.email}
            </h1>
            <p className="mt-3 max-w-xl text-sm text-neutral-600 dark:text-neutral-300">
              Manage your resources, explore recent activity, and upgrade your plan with a single click.
            </p>
          </div>
          <div className="w-full max-w-sm rounded-xl border border-neutral-200 bg-neutral-50 p-6 text-center dark:border-neutral-800 dark:bg-neutral-900">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
              Upgrade to Pro
            </h2>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
              Unlock advanced tooling and premium support for just $9 (test mode).
            </p>
            <div className="mt-4">
              <CheckoutButton />
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
          <p className="text-sm text-neutral-500">Items created</p>
          <p className="mt-2 text-3xl font-semibold text-neutral-900 dark:text-neutral-50">
            {itemsCount}
          </p>
          <p className="mt-1 text-xs text-neutral-500">Create, edit, and manage your content under /items.</p>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
          <p className="text-sm text-neutral-500">Account email</p>
          <p className="mt-2 text-lg font-medium text-neutral-900 dark:text-neutral-50">{user.email}</p>
          <p className="mt-1 text-xs text-neutral-500">Your credentials provider uses email + bcrypt for security.</p>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
          <p className="text-sm text-neutral-500">Authentication</p>
          <p className="mt-2 text-lg font-medium text-neutral-900 dark:text-neutral-50">
            {user.emailVerified ? "Email verified" : "Email pending"}
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            Add Google OAuth variables to enable one-click sign in.
          </p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">Recent items</h2>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
            Quick snapshot of the latest items you&apos;ve created.
          </p>
          <div className="mt-4 space-y-3">
            {recentItems.length === 0 ? (
              <p className="text-sm text-neutral-500">No items yet. Head over to /items to create your first one.</p>
            ) : (
              recentItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-lg border border-neutral-200 px-4 py-3 text-sm dark:border-neutral-800"
                >
                  <div>
                    <p className="font-medium text-neutral-900 dark:text-neutral-50">{item.title}</p>
                    {item.description ? (
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">{item.description}</p>
                    ) : null}
                  </div>
                  <span className="text-xs text-neutral-500">
                    {formatDistanceToNow(item.createdAt, { addSuffix: true })}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">Billing activity</h2>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
            Stripe webhook events captured for this account.
          </p>
          <div className="mt-4 space-y-3">
            {billingEvents.length === 0 ? (
              <p className="text-sm text-neutral-500">
                No billing events yet. Initiate a checkout to see webhook logs.
              </p>
            ) : (
              billingEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center justify-between rounded-lg border border-neutral-200 px-4 py-3 text-sm dark:border-neutral-800"
                >
                  <div>
                    <p className="font-medium text-neutral-900 dark:text-neutral-50">{event.type}</p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">{event.stripeEventId}</p>
                  </div>
                  <span className="text-xs text-neutral-500">
                    {formatDistanceToNow(event.createdAt, { addSuffix: true })}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
