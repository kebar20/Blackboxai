import { headers } from "next/headers";
import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/auth-helpers";
import { stripeClient } from "@/lib/stripe";

export async function POST() {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!stripeClient) {
    return NextResponse.json(
      { error: "Stripe is not configured. Please set STRIPE_SECRET_KEY." },
      { status: 500 },
    );
  }

  const origin = headers().get("origin") ?? process.env.NEXTAUTH_URL ?? "http://localhost:3000";

  try {
    const session = await stripeClient.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      client_reference_id: user.id,
      customer_email: user.email ?? undefined,
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: 900,
            product_data: {
              name: "BlackboxAI Pro Plan",
              description: "Upgrade to unlock premium tooling and support.",
            },
          },
          quantity: 1,
        },
      ],
      success_url: `${origin}/dashboard/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/dashboard/checkout/cancel`,
    });

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    console.error("Stripe checkout session error", error);
    return NextResponse.json({ error: "Unable to create Checkout session." }, { status: 500 });
  }
}
