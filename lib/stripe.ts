import Stripe from "stripe"

export function getStripe() {
  return new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2026-05-27.dahlia",
    typescript: true,
  })
}

export const PLANS = {
  starter: {
    name: "Starter",
    price: 2900,
    interval: "month" as const,
    priceId: process.env.STRIPE_STARTER_PRICE_ID || "price_starter",
  },
  pro: {
    name: "Pro",
    price: 5900,
    interval: "month" as const,
    priceId: process.env.STRIPE_PRO_PRICE_ID || "price_pro",
  },
}
