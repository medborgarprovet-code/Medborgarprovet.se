import { loadStripe, Stripe } from '@stripe/stripe-js';
import { config } from './config';

let stripePromise: Promise<Stripe | null> | null = null;

export function getStripe(): Promise<Stripe | null> {
  if (!config.stripe.publishableKey) {
    return Promise.resolve(null);
  }

  if (!stripePromise) {
    stripePromise = loadStripe(config.stripe.publishableKey);
  }

  return stripePromise;
}

/**
 * Start Stripe Checkout via Supabase Edge Function.
 * Create a `create-checkout-session` function in Supabase that returns { url }.
 */
export async function createStripeCheckoutSession(
  priceId: string,
  accessToken: string,
): Promise<string> {
  const response = await fetch(
    `${config.supabase.url}/functions/v1/create-checkout-session`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        priceId,
        successUrl: `${config.app.url}/subscription/success`,
        cancelUrl: `${config.app.url}/subscription`,
      }),
    },
  );

  if (!response.ok) {
    throw new Error('Kunde inte starta betalning');
  }

  const { url } = await response.json();
  return url;
}
