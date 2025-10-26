"use client";

import { loadStripe, type Stripe } from "@stripe/stripe-js";
import { useState } from "react";

import { Button } from "@/components/ui/button";

let stripePromise: Promise<Stripe | null> | null = null;

function getStripe() {
  if (!stripePromise) {
    const publicKey =
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? process.env.STRIPE_PUBLISHABLE_KEY;
    stripePromise = publicKey ? loadStripe(publicKey) : Promise.resolve(null);
  }
  return stripePromise;
}

export function CheckoutButton() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.error ?? "Failed to create checkout session.");
      }

      const data = (await response.json()) as { sessionId?: string; url?: string };

      const stripe = await getStripe();

      if (stripe && data.sessionId) {
        const { error: stripeError } = await stripe.redirectToCheckout({
          sessionId: data.sessionId,
        });

        if (stripeError) {
          throw new Error(stripeError.message);
        }
      } else if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error("Checkout session missing redirect information.");
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unexpected error";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-2">
      <Button onClick={handleCheckout} disabled={isLoading} className="w-full">
        {isLoading ? "Redirecting..." : "Start checkout"}
      </Button>
      {error ? <p className="text-sm text-red-500">{error}</p> : null}
      {!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY && !process.env.STRIPE_PUBLISHABLE_KEY ? (
        <p className="text-xs text-neutral-500">
          Set <code>NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</code> to enable Stripe.js redirection.
        </p>
      ) : null}
    </div>
  );
}
