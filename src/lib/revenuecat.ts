import { Platform } from 'react-native';
import Purchases, {
  LOG_LEVEL,
  CustomerInfo,
  PurchasesPackage,
} from 'react-native-purchases';
import { config } from './config';

let initialized = false;

export async function initRevenueCat(userId?: string): Promise<void> {
  if (Platform.OS === 'web') return;

  const apiKey =
    Platform.OS === 'ios'
      ? config.revenueCat.iosApiKey
      : config.revenueCat.androidApiKey;

  if (!apiKey) {
    if (__DEV__) {
      console.warn('[RevenueCat] Missing API key for', Platform.OS);
    }
    return;
  }

  if (__DEV__) {
    Purchases.setLogLevel(LOG_LEVEL.DEBUG);
  }

  Purchases.configure({ apiKey, appUserID: userId });
  initialized = true;
}

export async function loginRevenueCat(userId: string): Promise<void> {
  if (Platform.OS === 'web' || !initialized) return;
  await Purchases.logIn(userId);
}

export async function logoutRevenueCat(): Promise<void> {
  if (Platform.OS === 'web' || !initialized) return;
  await Purchases.logOut();
}

export async function getOfferings(): Promise<PurchasesPackage[]> {
  if (Platform.OS === 'web' || !initialized) return [];

  const offerings = await Purchases.getOfferings();
  return offerings.current?.availablePackages ?? [];
}

export async function purchasePackage(
  pkg: PurchasesPackage,
): Promise<CustomerInfo> {
  const { customerInfo } = await Purchases.purchasePackage(pkg);
  return customerInfo;
}

export async function restorePurchases(): Promise<CustomerInfo> {
  return Purchases.restorePurchases();
}

export function hasActiveSubscription(info: CustomerInfo): boolean {
  return Object.keys(info.entitlements.active).length > 0;
}
