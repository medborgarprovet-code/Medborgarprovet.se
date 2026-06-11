import { Platform } from 'react-native';
import { router } from 'expo-router';

/** True when running in a mobile browser — still treated as website, not the native app. */
export function isWebSite() {
  return Platform.OS === 'web';
}

export function isNativeApp() {
  return Platform.OS === 'ios' || Platform.OS === 'android';
}

/** After login / OAuth: web opens study hub, native app opens tabs home. */
export function goToPlatformHome() {
  if (isWebSite()) {
    router.replace('/(tabs)/study');
  } else {
    router.replace('/(tabs)');
  }
}

export function goToPlatformStudy() {
  if (isWebSite()) {
    router.replace('/(tabs)/study');
  } else {
    router.replace('/(tabs)/study');
  }
}

/** Public marketing pages — no app shell. */
export const WEB_MARKETING_SEGMENTS = new Set([
  'landing',
  'om-oss',
  'om-medborgarskapsprovet',
  'villkor',
  'integritetspolicy',
]);

export const WEB_AUTH_SEGMENTS = new Set(['auth', '(auth)']);

export function isWebMarketingRoute(rootSegment: string | undefined) {
  if (!rootSegment || rootSegment === 'index') return true;
  return WEB_MARKETING_SEGMENTS.has(rootSegment);
}

export function isWebAuthRoute(rootSegment: string | undefined) {
  return !!rootSegment && WEB_AUTH_SEGMENTS.has(rootSegment);
}

/** Which app nav item is active for the current pathname (web only). */
export function getWebAppNavActive(pathname: string): string {
  const p = pathname.toLowerCase();
  if (
    p.includes('/study') ||
    p.includes('subject-selection') ||
    p.includes('society-topics') ||
    p.includes('/topic/') ||
    p.includes('history-periods') ||
    p.includes('culture-topics') ||
    p.includes('geography-topics') ||
    p.includes('democracy-topics') ||
    p.includes('/period/') ||
    p.includes('swedish-selection')
  ) {
    return 'study';
  }
  if (p.includes('/forum') || p.includes('create-post')) return 'forum';
  if (p.includes('/progress')) return 'progress';
  if (p.includes('/profile')) return 'profile';
  if (p.endsWith('/(tabs)') || p.endsWith('/(tabs)/') || /\/(\(tabs\))?\/?$/.test(p)) {
    return 'home';
  }
  return 'home';
}
