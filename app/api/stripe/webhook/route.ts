import { NextRequest, NextResponse } from "next/server"
import { getStripe } from "@/lib/stripe"
import { createServiceClient } from "@/lib/supabase"
import type Stripe from "stripe"

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get("stripe-signature")!

  let event: Stripe.Event
  try {
    event = getStripe().webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    console.error("Webhook signature verification failed:", err)
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
  }

  const supabase = createServiceClient()

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session
      const userId = session.metadata?.userId
      const subscriptionId = session.subscription as string

      if (userId && subscriptionId) {
        const subscription = await getStripe().subscriptions.retrieve(subscriptionId)

        await supabase.from("subscriptions").upsert({
          user_id: userId,
          stripe_subscription_id: subscriptionId,
          plan: subscription.items.data[0]?.price?.lookup_key === "pro" ? "pro" : "starter",
          status: "active",
          current_period_end: new Date((subscription.items.data[0]?.current_period_end ?? 0) * 1000).toISOString(),
        })
      }
      break
    }

    case "invoice.paid": {
      const invoice = event.data.object as Stripe.Invoice & { subscription: string }
      const subscriptionId = invoice.subscription

      if (subscriptionId) {
        const subscription = await getStripe().subscriptions.retrieve(subscriptionId)
        await supabase
          .from("subscriptions")
          .update({
            status: "active",
            current_period_end: new Date((subscription.items.data[0]?.current_period_end ?? 0) * 1000).toISOString(),
          })
          .eq("stripe_subscription_id", subscriptionId)
      }
      break
    }

    case "customer.subscription.deleted": {
      const deletedSubscription = event.data.object as Stripe.Subscription
      await supabase
        .from("subscriptions")
        .update({ status: "canceled" })
        .eq("stripe_subscription_id", deletedSubscription.id)
      break
    }
  }

  return NextResponse.json({ received: true })
}
