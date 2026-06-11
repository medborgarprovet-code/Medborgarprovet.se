import Stripe from 'https://esm.sh/stripe@14?target=deno';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

export function getStripe() {
  const key = Deno.env.get('STRIPE_SECRET_KEY');
  if (!key) throw new Error('STRIPE_SECRET_KEY is not configured');
  return new Stripe(key, { apiVersion: '2023-10-16' });
}

export function appBaseUrl() {
  return (Deno.env.get('APP_URL') ?? 'https://medborgarprovet.se').replace(/\/$/, '');
}

function isAllowedRedirectUrl(url: string) {
  const base = appBaseUrl();
  const extras = (Deno.env.get('ALLOWED_ORIGINS') ?? '')
    .split(',')
    .map((s) => s.trim().replace(/\/$/, ''))
    .filter(Boolean);
  const allowed = new Set([base, ...extras]);
  return [...allowed].some((origin) => url === origin || url.startsWith(`${origin}/`));
}

export function resolveCheckoutUrls(body: {
  successUrl?: string;
  cancelUrl?: string;
  returnPath?: string;
}) {
  const base = appBaseUrl();
  const path = (body.returnPath ?? '/profile').startsWith('/')
    ? (body.returnPath ?? '/profile')
    : `/${body.returnPath ?? 'profile'}`;

  const defaults = {
    successUrl: `${base}${path}?checkout=success`,
    cancelUrl: `${base}${path}?checkout=canceled`,
  };

  if (body.successUrl && isAllowedRedirectUrl(body.successUrl)) {
    defaults.successUrl = body.successUrl;
  }
  if (body.cancelUrl && isAllowedRedirectUrl(body.cancelUrl)) {
    defaults.cancelUrl = body.cancelUrl;
  }

  return defaults;
}

export async function requireUser(req: Request) {
  const authHeader = req.headers.get('Authorization');
  if (!authHeader) {
    throw new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_ANON_KEY')!,
    { global: { headers: { Authorization: authHeader } } },
  );

  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) {
    throw new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return { supabase, user };
}

export async function getOrCreateStripeCustomer(
  stripe: Stripe,
  supabase: ReturnType<typeof createClient>,
  user: { id: string; email?: string },
) {
  const { data: profile } = await supabase
    .from('profiles')
    .select('stripe_customer_id')
    .eq('id', user.id)
    .maybeSingle();

  if (profile?.stripe_customer_id) {
    return profile.stripe_customer_id as string;
  }

  const customer = await stripe.customers.create({
    email: user.email,
    metadata: { supabase_user_id: user.id },
  });

  await supabase
    .from('profiles')
    .update({ stripe_customer_id: customer.id })
    .eq('id', user.id);

  return customer.id;
}
