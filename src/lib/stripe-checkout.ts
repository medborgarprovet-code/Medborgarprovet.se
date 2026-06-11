import { Platform } from 'react-native';
import * as Linking from 'expo-linking';
import { supabase } from '@/lib/supabase';
import { config } from '@/lib/config';

type CheckoutReturn = 'profile' | 'landing';

export function getStripeCheckoutUrls(returnTo: CheckoutReturn = 'profile') {
  const base = config.app.url.replace(/\/$/, '');
  const path = returnTo === 'landing' ? '/landing' : '/profile';
  return {
    successUrl: `${base}${path}?checkout=success`,
    cancelUrl: `${base}${path}?checkout=canceled`,
    returnPath: path,
  };
}

export async function startStripeCheckout(
  which: 'premium' | 'fourmonth',
  returnTo: CheckoutReturn = 'profile',
): Promise<void> {
  const fnName = which === 'premium' ? 'create-checkout' : 'create-payment';
  const urls = getStripeCheckoutUrls(returnTo);

  const { data, error } = await supabase.functions.invoke(fnName, { body: urls });
  if (error) throw error;
  if (!data?.url) throw new Error('Ingen checkout-URL mottagen');

  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    window.location.href = data.url as string;
    return;
  }
  await Linking.openURL(data.url as string);
}

export async function startStripeCustomerPortal(): Promise<void> {
  const base = config.app.url.replace(/\/$/, '');
  const { data, error } = await supabase.functions.invoke('customer-portal', {
    body: { returnUrl: `${base}/profile` },
  });
  if (error) throw error;
  if (!data?.url) throw new Error('Ingen portal-URL mottagen');

  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    window.location.href = data.url as string;
    return;
  }
  await Linking.openURL(data.url as string);
}

/** Clear ?checkout= / ?payment= from the address bar after handling. */
export function clearCheckoutQueryParam() {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (!url.searchParams.has('checkout') && !url.searchParams.has('payment')) return;
  url.searchParams.delete('checkout');
  url.searchParams.delete('payment');
  url.searchParams.delete('session_id');
  const next = `${url.pathname}${url.search}${url.hash}`;
  window.history.replaceState({}, document.title, next || url.pathname);
}
