import { useCheckoutReturn } from '@/hooks/useCheckoutReturn';

/** Shows toast + refreshes subscription after Stripe redirect on any page. */
export function StripeReturnHandler() {
  useCheckoutReturn();
  return null;
}
