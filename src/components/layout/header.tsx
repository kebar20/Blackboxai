import Link from "next/link";

import { getCurrentUser } from "@/lib/auth-helpers";
import { buttonClasses } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { SignOutButton } from "@/components/auth/sign-out-button";

export async function Header() {
  const user = await getCurrentUser();

  return (
    <header className="border-b border-neutral-200 bg-white/80 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/70">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold text-neutral-900 transition-colors hover:text-neutral-700 dark:text-neutral-100 dark:hover:text-neutral-300"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-sm font-bold uppercase text-white dark:bg-neutral-100 dark:text-neutral-900">
            BB
          </span>
          <span className="hidden sm:inline">BlackboxAI</span>
        </Link>
        <div className="flex items-center gap-3">
          <nav className="hidden items-center gap-4 text-sm font-medium md:flex">
            <Link
              href="/#features"
              className="text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
            >
              Features
            </Link>
            <Link
              href="/#stack"
              className="text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
            >
              Stack
            </Link>
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
                >
                  Dashboard
                </Link>
                <Link
                  href="/items"
                  className="text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
                >
                  Items
                </Link>
              </>
            ) : null}
          </nav>
          <ThemeToggle />
          {user ? (
            <div className="hidden items-center gap-3 md:flex">
              <span className="text-sm text-neutral-600 dark:text-neutral-300">
                Hi, {user.name?.split(" ")[0] ?? "there"}
              </span>
              <SignOutButton />
            </div>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Link
                href="/auth/sign-in"
                className={buttonClasses({ variant: "ghost", size: "sm" })}
              >
                Sign in
              </Link>
              <Link
                href="/auth/sign-up"
                className={buttonClasses({ variant: "primary", size: "sm" })}
              >
                Get started
              </Link>
            </div>
          )}
          <div className="flex items-center gap-2 md:hidden">
            {user ? (
              <SignOutButton />
            ) : (
              <Link
                href="/auth/sign-in"
                className={buttonClasses({ variant: "primary", size: "sm" })}
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
