import { Platform } from 'react-native';
import Constants from 'expo-constants';

// IMPORTANT: `process.env.EXPO_PUBLIC_*` must be referenced *statically* so that
// Expo/Babel can inline the value into the web bundle at build time. A dynamic
// lookup like `process.env[key]` is NOT inlined and resolves to undefined on web,
// which previously caused `createClient('', '')` to throw and white-screen the app.
function pick(value: string | undefined, key: string): string {
  const resolved = value ?? (Constants.expoConfig?.extra?.[key] as string | undefined);
  if (!resolved) {
    if (__DEV__) {
      console.warn(`[config] Missing env: ${key}`);
    }
    return '';
  }
  return resolved;
}

export const config = {
  supabase: {
    url: pick(process.env.EXPO_PUBLIC_SUPABASE_URL, 'EXPO_PUBLIC_SUPABASE_URL'),
    anonKey: pick(
      process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
      'EXPO_PUBLIC_SUPABASE_ANON_KEY',
    ),
  },
  stripe: {
    publishableKey: pick(
      process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY,
      'EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY',
    ),
  },
  revenueCat: {
    iosApiKey: pick(
      process.env.EXPO_PUBLIC_REVENUECAT_IOS_API_KEY,
      'EXPO_PUBLIC_REVENUECAT_IOS_API_KEY',
    ),
    androidApiKey: pick(
      process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY,
      'EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY',
    ),
  },
  app: {
    url: pick(process.env.EXPO_PUBLIC_APP_URL, 'EXPO_PUBLIC_APP_URL') || 'http://localhost:8081',
    scheme: 'medborgarprovet',
  },
  stores: {
    iosUrl: pick(process.env.EXPO_PUBLIC_APP_STORE_URL, 'EXPO_PUBLIC_APP_STORE_URL'),
    androidUrl: pick(process.env.EXPO_PUBLIC_PLAY_STORE_URL, 'EXPO_PUBLIC_PLAY_STORE_URL'),
  },
  google: {
    /** Same Web Client ID as in Supabase → Authentication → Google provider. */
    webClientId: pick(
      process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
      'EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID',
    ),
  },
  isWeb: Platform.OS === 'web',
  isNative: Platform.OS === 'ios' || Platform.OS === 'android',
} as const;

export function isGoogleWebSignInEnabled() {
  return Platform.OS === 'web' && !!config.google.webClientId;
}
