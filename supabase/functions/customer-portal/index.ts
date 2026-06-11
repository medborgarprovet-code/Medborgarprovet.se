import { corsHeaders, handleCors } from '../_shared/cors.ts';
import {
  appBaseUrl,
  getOrCreateStripeCustomer,
  getStripe,
  requireUser,
} from '../_shared/stripe.ts';

/** Stripe billing portal — return URL points to medborgarprovet.se profile. */
Deno.serve(async (req) => {
  const cors = handleCors(req);
  if (cors) return cors;

  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405, headers: corsHeaders });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const returnUrl =
      body.returnUrl ?? `${appBaseUrl()}/profile`;

    const stripe = getStripe();
    const { supabase, user } = await requireUser(req);
    const customerId = await getOrCreateStripeCustomer(stripe, supabase, user);

    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: returnUrl,
    });

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (e) {
    if (e instanceof Response) return e;
    const message = e instanceof Error ? e.message : 'Portal failed';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
