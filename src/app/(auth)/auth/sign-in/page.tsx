import type { Metadata } from "next";

import { SignInForm } from "@/components/auth/sign-in-form";

interface SignInPageProps {
  searchParams?: Record<string, string | string[] | undefined>;
}

export const metadata: Metadata = {
  title: "Sign in | BlackboxAI",
};

export default function SignInPage({ searchParams }: SignInPageProps) {
  const errorParam = searchParams?.error;
  const googleEnabled = Boolean(
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET,
  );

  return (
    <SignInForm
      googleEnabled={googleEnabled}
      initialError={typeof errorParam === "string" ? errorParam : undefined}
    />
  );
}
