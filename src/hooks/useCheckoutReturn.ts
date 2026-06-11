import { useEffect } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { clearCheckoutQueryParam } from '@/lib/stripe-checkout';
import { toast } from '@/lib/toast';
import { useSubscription } from '@/providers/SubscriptionProvider';

/** Handle Stripe redirect query params on web (checkout + legacy payment keys). */
export function useCheckoutReturn() {
  const { checkout, payment } = useLocalSearchParams<{
    checkout?: string;
    payment?: string;
  }>();
  const { refresh } = useSubscription();

  useEffect(() => {
    const status = checkout ?? payment;
    if (!status) return;

    if (status === 'canceled') {
      toast.info('Betalningen avbröts. Du kan försöka igen när du vill.');
    } else if (status === 'success') {
      toast.success('Tack! Din betalning genomfördes.');
      void refresh();
    }

    clearCheckoutQueryParam();
  }, [checkout, payment, refresh]);
}
