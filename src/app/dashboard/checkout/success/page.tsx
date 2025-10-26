import Link from "next/link";
import type { Metadata } from "next";

import { buttonClasses } from "@/components/ui/button";

interface PageProps {
  searchParams?: Record<string, string | string[] | undefined>;
}

export const metadata: Metadata = {
  title: "Checkout successful | BlackboxAI",
};

export default function CheckoutSuccessPage({ searchParams }: PageProps) {
  const sessionIdParam = searchParams?.session_id;
  const sessionId = Array.isArray(sessionIdParam) ? sessionIdParam[0] : sessionIdParam;

  return (
    <div className="mx-auto max-w-2xl space-y-6 rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
      <h1 className="text-3xl font-semibold text-neutral-900 dark:text-neutral-50">
        Payment successful
      </h1>
      <p className="text-sm text-neutral-600 dark:text-neutral-300">
        Thanks for trying the Stripe integration. You can find a record of this event in the billing activity
        section of your dashboard.
      </p>
      {sessionId ? (
        <p className="rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-xs font-mono text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
          Session ID: {sessionId}
        </p>
      ) : null}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link href="/dashboard" className={buttonClasses({ variant: "primary", size: "lg" })}>
          Back to dashboard
        </Link>
        <Link href="/items" className={buttonClasses({ variant: "ghost", size: "lg" })}>
          Manage items
        </Link>
      </div>
    </div>
  );
}
