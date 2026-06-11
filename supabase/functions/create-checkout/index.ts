import { corsHeaders, handleCors } from '../_shared/cors.ts';
import {
  getOrCreateStripeCustomer,
  getStripe,
  requireUser,
  resolveCheckoutUrls,
} from '../_shared/stripe.ts';

/** Monthly premium subscription checkout. */
Deno.serve(async (req) => {
  const cors = handleCors(req);
  if (cors) return cors;

  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405, headers: corsHeaders });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const { successUrl, cancelUrl } = resolveCheckoutUrls(body);
    const priceId =
      Deno.env.get('STRIPE_PREMIUM_PRICE_ID') ?? 'price_1TObbrCJXZm3tOZ288vPseO2';

    const stripe = getStripe();
    const { supabase, user } = await requireUser(req);
    const customerId = await getOrCreateStripeCustomer(stripe, supabase, user);

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      customer: customerId,
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: { supabase_user_id: user.id, plan: 'premium' },
    });

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (e) {
    if (e instanceof Response) return e;
    const message = e instanceof Error ? e.message : 'Checkout failed';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
