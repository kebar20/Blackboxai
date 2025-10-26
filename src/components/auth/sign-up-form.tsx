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
import { SignUpInput, signUpSchema } from "@/lib/validations/auth";

interface SignUpFormProps {
  googleEnabled: boolean;
}

export function SignUpForm({ googleEnabled }: SignUpFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const onSubmit = async (values: SignUpInput) => {
    setServerError(null);
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        const message = payload?.error ?? "Unable to create your account.";
        setServerError(message);
        return;
      }

      const signInResult = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
        callbackUrl: "/dashboard",
      });

      if (signInResult?.error) {
        setServerError("Account created, but automatic sign-in failed. Please sign in manually.");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      console.error(error);
      setServerError("Something went wrong. Please try again.");
    }
  };

  const handleGoogleSignUp = async () => {
    setServerError(null);
    await signIn("google", { callbackUrl: "/dashboard" });
  };

  return (
    <div className="space-y-6">
      <header className="space-y-2 text-center">
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-50">
          Create your account
        </h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-300">
          Start building with the full-stack scaffold in just a few clicks.
        </p>
      </header>

      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Jane Doe" error={Boolean(errors.name)} {...register("name")} />
          {errors.name ? <p className="text-sm text-red-500">{errors.name.message}</p> : null}
        </div>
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
          {errors.email ? <p className="text-sm text-red-500">{errors.email.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            error={Boolean(errors.password)}
            {...register("password")}
          />
          {errors.password ? (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Confirm password</Label>
          <Input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            error={Boolean(errors.confirmPassword)}
            {...register("confirmPassword")}
          />
          {errors.confirmPassword ? (
            <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
          ) : null}
        </div>
        {serverError ? <p className="text-sm text-red-500">{serverError}</p> : null}
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Creating account..." : "Create account"}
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
            onClick={handleGoogleSignUp}
            className={buttonClasses({ variant: "outline", size: "lg", className: "w-full" })}
          >
            Google
          </button>
        </div>
      ) : null}

      <p className="text-center text-sm text-neutral-600 dark:text-neutral-300">
        Already have an account? <LinkWithStyle href="/auth/sign-in">Sign in</LinkWithStyle>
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
