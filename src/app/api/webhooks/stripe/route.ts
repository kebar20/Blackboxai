import { headers } from "next/headers";
import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { stripeClient } from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!stripeClient) {
    return NextResponse.json(
      { error: "Stripe is not configured." },
      { status: 500 },
    );
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    return NextResponse.json({ error: "Webhook secret not configured." }, { status: 500 });
  }

  const signature = headers().get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing Stripe signature." }, { status: 400 });
  }

  const rawBody = await request.text();

  let event: Stripe.Event;

  try {
    event = stripeClient.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Stripe webhook signature verification failed", message);
    return NextResponse.json({ error: `Webhook Error: ${message}` }, { status: 400 });
  }

  try {
    const payload = event.data.object as Record<string, unknown>;
    let userId: string | undefined;

    if (event.type === "checkout.session.completed") {
      const session = payload as Stripe.Checkout.Session;
      userId = session.client_reference_id ?? undefined;
    }

    await prisma.billingEvent.upsert({
      where: { stripeEventId: event.id },
      update: {
        type: event.type,
        data: payload as unknown as Prisma.JsonValue,
        userId,
      },
      create: {
        stripeEventId: event.id,
        type: event.type,
        data: payload as unknown as Prisma.JsonValue,
        userId,
      },
    });

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Error handling Stripe webhook", error);
    return NextResponse.json({ error: "Webhook handler failed." }, { status: 500 });
  }
}
