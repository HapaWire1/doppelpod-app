import { stripePriceIdFor, type BillingPeriod } from "@/lib/plans";

/** Existing Stripe price IDs. Do not invent new prices here. */
export function priceIdFor(tier: string, billingPeriod: BillingPeriod): string {
  return stripePriceIdFor(tier, billingPeriod);
}

export async function startStripeCheckout(tier: string, billingPeriod: BillingPeriod) {
  const priceId = priceIdFor(tier, billingPeriod);
  const res = await fetch("/api/create-checkout-session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tier: tier.toLowerCase(), priceId }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Checkout failed");
  }

  if (data.url) {
    window.location.href = data.url;
    return { redirected: true as const };
  }

  if (data.mock) {
    return { mock: true as const };
  }

  throw new Error("Checkout did not return a URL.");
}
