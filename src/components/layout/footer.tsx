import Link from "next/link";
import { Suspense } from "react";

function CurrentYear() {
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white/90 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/90">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <span>
          © <Suspense fallback={null}><CurrentYear /></Suspense> BlackboxAI. All rights reserved.
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="transition-colors hover:text-neutral-700 dark:hover:text-neutral-200"
          >
            Home
          </Link>
          <Link
            href="/dashboard"
            className="transition-colors hover:text-neutral-700 dark:hover:text-neutral-200"
          >
            Dashboard
          </Link>
          <Link
            href="https://vercel.com/docs"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-neutral-700 dark:hover:text-neutral-200"
          >
            Deploying to Vercel
          </Link>
        </div>
      </div>
    </footer>
  );
}
