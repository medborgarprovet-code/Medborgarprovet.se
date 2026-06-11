import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import { Platform } from 'react-native';
import { PurchasesPackage } from 'react-native-purchases';
import { supabase } from '@/lib/supabase';
import { config } from '@/lib/config';
import {
  getOfferings,
  purchasePackage,
  restorePurchases,
  hasActiveSubscription,
} from '@/lib/revenuecat';
import { createStripeCheckoutSession } from '@/lib/stripe';
import { useAuth } from './AuthProvider';

export type Plan = 'free' | 'premium' | 'fourmonth';

interface SubscriptionContextValue {
  plan: Plan;
  subscribed: boolean;
  subscription_end: string | null;
  access_end: string | null;
  cancel_at_period_end: boolean;
  isPremium: boolean;
  loading: boolean;
  refresh: () => Promise<void>;
  // Payment surfaces (wired up fully in Phase 8).
  packages: PurchasesPackage[];
  purchase: (pkg: PurchasesPackage) => Promise<void>;
  purchaseWeb: (priceId: string) => Promise<void>;
  restore: () => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionContextValue | null>(null);

type ServerState = {
  plan: Plan;
  subscribed: boolean;
  subscription_end: string | null;
  access_end: string | null;
  cancel_at_period_end: boolean;
};

const EMPTY: ServerState = {
  plan: 'free',
  subscribed: false,
  subscription_end: null,
  access_end: null,
  cancel_at_period_end: false,
};

export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const { user, session } = useAuth();
  const [state, setState] = useState<ServerState>(EMPTY);
  const [loading, setLoading] = useState(false);
  const [packages, setPackages] = useState<PurchasesPackage[]>([]);
  const [rcPremium, setRcPremium] = useState(false);

  const refresh = useCallback(async () => {
    if (!user) {
      setState(EMPTY);
      return;
    }
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('check-subscription');
      if (error) throw error;
      setState({
        plan: (data?.plan as Plan) ?? 'free',
        subscribed: !!data?.subscribed,
        subscription_end: data?.subscription_end ?? null,
        access_end: data?.access_end ?? null,
        cancel_at_period_end: !!data?.cancel_at_period_end,
      });
    } catch (e) {
      console.error('[subscription] refresh failed', e);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Load RevenueCat offerings on native.
  useEffect(() => {
    if (!config.isNative) return;
    getOfferings()
      .then(setPackages)
      .catch((e) => console.error('[subscription] offerings failed', e));
  }, []);

  // Auto-refresh every 60s while logged in.
  useEffect(() => {
    if (!user) return;
    const id = setInterval(refresh, 60_000);
    return () => clearInterval(id);
  }, [user, refresh]);

  const purchase = useCallback(
    async (pkg: PurchasesPackage) => {
      const info = await purchasePackage(pkg);
      setRcPremium(hasActiveSubscription(info));
      await refresh();
    },
    [refresh],
  );

  const purchaseWeb = useCallback(
    async (priceId: string) => {
      if (!session?.access_token) {
        throw new Error('Du måste vara inloggad');
      }
      const url = await createStripeCheckoutSession(priceId, session.access_token);
      if (Platform.OS === 'web' && typeof window !== 'undefined') {
        window.location.href = url;
      }
    },
    [session],
  );

  const restore = useCallback(async () => {
    const info = await restorePurchases();
    setRcPremium(hasActiveSubscription(info));
    await refresh();
  }, [refresh]);

  const now = Date.now();
  const serverPremium =
    state.plan === 'premium' && state.subscribed
      ? true
      : state.plan === 'fourmonth' && state.access_end
        ? new Date(state.access_end).getTime() > now
        : false;
  const isPremium = serverPremium || rcPremium;

  return (
    <SubscriptionContext.Provider
      value={{
        ...state,
        isPremium,
        loading,
        refresh,
        packages,
        purchase,
        purchaseWeb,
        restore,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  const ctx = useContext(SubscriptionContext);
  if (!ctx) {
    throw new Error('useSubscription must be used within SubscriptionProvider');
  }
  return ctx;
}
