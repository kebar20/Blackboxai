"use client";

import Link from "next/link";
import { type ReactNode, useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button, buttonClasses } from "@/components/ui/button";
import { SignInInput, signInSchema } from "@/lib/validations/auth";

const nextAuthErrorMessages: Record<string, string> = {
  CredentialsSignin: "Invalid email or password.",
  OAuthAccountNotLinked: "Please sign in using the originally connected provider.",
};

interface SignInFormProps {
  googleEnabled: boolean;
  initialError?: string;
}

export function SignInForm({ googleEnabled, initialError }: SignInFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInInput>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(
    initialError ? nextAuthErrorMessages[initialError] ?? initialError : null,
  );

  const onSubmit = async (values: SignInInput) => {
    setServerError(null);
    const result = await signIn("credentials", {
      ...values,
      redirect: false,
      callbackUrl: "/dashboard",
    });

    if (result?.error) {
      setServerError(nextAuthErrorMessages[result.error] ?? "Unable to sign in with those credentials.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  };

  const handleGoogleSignIn = async () => {
    setServerError(null);
    await signIn("google", { callbackUrl: "/dashboard" });
  };

  return (
    <div className="space-y-6">
      <header className="space-y-2 text-center">
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-50">Welcome back</h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-300">
          Sign in to access your dashboard and manage your data.
        </p>
      </header>

      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            error={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email ? (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            error={Boolean(errors.password)}
            {...register("password")}
          />
          {errors.password ? (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          ) : null}
        </div>
        {serverError ? <p className="text-sm text-red-500">{serverError}</p> : null}
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Signing in..." : "Sign in"}
        </Button>
      </form>

      {googleEnabled ? (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-neutral-500">
            <span className="w-full border-t border-neutral-200 dark:border-neutral-800" />
            <span>Or continue with</span>
            <span className="w-full border-t border-neutral-200 dark:border-neutral-800" />
          </div>
          <button
            type="button"
            onClick={handleGoogleSignIn}
            className={buttonClasses({ variant: "outline", size: "lg", className: "w-full" })}
          >
            Google
          </button>
        </div>
      ) : null}

      <p className="text-center text-sm text-neutral-600 dark:text-neutral-300">
        Don&apos;t have an account? {" "}
        <LinkWithStyle href="/auth/sign-up">Create one</LinkWithStyle>
      </p>
    </div>
  );
}

interface LinkWithStyleProps {
  href: string;
  children: ReactNode;
}

function LinkWithStyle({ href, children }: LinkWithStyleProps) {
  return (
    <Link
      href={href}
      className="font-semibold text-neutral-900 underline-offset-4 transition hover:underline dark:text-neutral-50"
    >
      {children}
    </Link>
  );
}
