import { stripe } from "@/lib/stripe";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import db from "../../../../../db/drizzle";
import { userSubscription } from "../../../../../db/schema";
import { eq } from "drizzle-orm";

const getId = (value: string | { id: string } | null | undefined) =>
  typeof value === "string" ? value : value?.id;

const saveSubscription = async (
  subscription: Stripe.Subscription,
  userId?: string,
) => {
  const firstItem = subscription.items.data[0];
  const customerId = getId(subscription.customer);

  if (!firstItem || !customerId) {
    throw new Error("Stripe subscription is missing its customer or price.");
  }

  const values = {
    userId,
    stripeSubscriptionId: subscription.id,
    stripeCustomerId: customerId,
    stripePriceId: firstItem.price.id,
    stripeCurrentPeriodEnd: new Date(firstItem.current_period_end * 1000),
  };

  if (userId) {
    // Stripe may retry webhook delivery; upsert so checkout completion is idempotent.
    await db
      .insert(userSubscription)
      .values(values as typeof userSubscription.$inferInsert)
      .onConflictDoUpdate({
        target: userSubscription.userId,
        set: {
          stripeSubscriptionId: values.stripeSubscriptionId,
          stripeCustomerId: values.stripeCustomerId,
          stripePriceId: values.stripePriceId,
          stripeCurrentPeriodEnd: values.stripeCurrentPeriodEnd,
        },
      });
    return;
  }

  await db
    .update(userSubscription)
    .set({
      stripePriceId: values.stripePriceId,
      stripeCurrentPeriodEnd: values.stripeCurrentPeriodEnd,
    })
    .where(eq(userSubscription.stripeSubscriptionId, subscription.id));
};

export async function POST(req: Request) {
  if (!process.env.STRIPE_API_KEY || !process.env.STRIPE_WEBHOOK_SECRET) {
    return new NextResponse("Stripe webhooks are not configured.", {
      status: 503,
    });
  }

  const signature = (await headers()).get("Stripe-Signature");
  if (!signature) {
    return new NextResponse("Missing Stripe-Signature header.", {
      status: 400,
    });
  }

  const body = await req.text();
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid signature";
    return new NextResponse(`Webhook error: ${message}`, { status: 400 });
  }

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.userId;
      const subscriptionId = getId(session.subscription);

      if (!userId || !subscriptionId) {
        return new NextResponse(
          "Checkout session is missing its user or subscription reference.",
          { status: 400 },
        );
      }

      const subscription = await stripe.subscriptions.retrieve(subscriptionId);
      await saveSubscription(subscription, userId);
    }

    if (event.type === "invoice.payment_succeeded") {
      // Subscription invoices reference their subscription through parent.subscription_details.
      const invoice = event.data.object as Stripe.Invoice;
      const subscriptionRef =
        invoice.parent?.subscription_details?.subscription;
      const subscriptionId = getId(subscriptionRef);

      // Ignore invoices that are not associated with a subscription.
      if (!subscriptionId) {
        return new NextResponse(null, { status: 200 });
      }

      const subscription = await stripe.subscriptions.retrieve(subscriptionId);
      const userId =
        invoice.parent?.subscription_details?.metadata?.userId ?? undefined;

      await saveSubscription(subscription, userId);
    }
  } catch (error) {
    // Return a non-2xx response for transient processing failures so Stripe retries.
    console.error("Stripe webhook processing failed:", error);
    return new NextResponse("Webhook processing failed.", { status: 500 });
  }

  return new NextResponse(null, { status: 200 });
}
