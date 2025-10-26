import Link from "next/link";
import type { Metadata } from "next";

import { buttonClasses } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Checkout canceled | BlackboxAI",
};

export default function CheckoutCancelPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
      <h1 className="text-3xl font-semibold text-neutral-900 dark:text-neutral-50">
        Checkout canceled
      </h1>
      <p className="text-sm text-neutral-600 dark:text-neutral-300">
        Your checkout session was canceled. You can restart the flow at any time from your dashboard.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link href="/dashboard" className={buttonClasses({ variant: "primary", size: "lg" })}>
          Return to dashboard
        </Link>
        <Link href="/items" className={buttonClasses({ variant: "ghost", size: "lg" })}>
          Manage items
        </Link>
      </div>
    </div>
  );
}
