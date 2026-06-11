import { Platform } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';
import { makeRedirectUri } from 'expo-auth-session';
import { supabase } from '@/lib/supabase';
import { config } from '@/lib/config';

WebBrowser.maybeCompleteAuthSession();

/** Canonical redirect URL registered in Supabase Auth settings. */
export function getAuthRedirectUri() {
  if (Platform.OS === 'web') {
    // Use live origin so PKCE storage and redirect match (avoids www vs apex mismatch).
    if (typeof window !== 'undefined' && window.location.origin) {
      return `${window.location.origin}/auth/callback`;
    }
    const base = config.app.url.replace(/\/$/, '');
    return `${base}/auth/callback`;
  }
  return makeRedirectUri({
    scheme: config.app.scheme,
    path: 'auth/callback',
  });
}

function parseUrl(url: string): URL {
  try {
    return new URL(url);
  } catch {
    return new URL(url, config.app.url);
  }
}

/**
 * Completes sign-in / email verification / password recovery from a callback URL.
 * Handles PKCE (?code=) and implicit (#access_token=) flows.
 */
export async function completeAuthSessionFromUrl(url: string) {
  const parsed = parseUrl(url);
  const hashParams = new URLSearchParams(
    parsed.hash.startsWith('#') ? parsed.hash.slice(1) : parsed.hash,
  );
  const queryParams = parsed.searchParams;

  const oauthError = queryParams.get('error_description') ?? queryParams.get('error');
  if (oauthError) {
    throw new Error(decodeURIComponent(oauthError.replace(/\+/g, ' ')));
  }

  const code = queryParams.get('code');
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) throw error;
    return;
  }

  const accessToken = hashParams.get('access_token');
  const refreshToken = hashParams.get('refresh_token');
  if (accessToken && refreshToken) {
    const { error } = await supabase.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken,
    });
    if (error) throw error;
    return;
  }

  const tokenHash = queryParams.get('token_hash');
  const type = queryParams.get('type');
  if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type: type as 'signup' | 'email' | 'recovery' | 'invite' | 'email_change',
    });
    if (error) throw error;
    return;
  }

  throw new Error('Auth callback missing credentials');
}

export async function signInWithOAuthProvider(provider: 'google' | 'apple') {
  const redirectTo = getAuthRedirectUri();

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo,
      skipBrowserRedirect: true,
    },
  });

  if (error) throw error;
  if (!data.url) throw new Error('OAuth URL missing');

  if (Platform.OS === 'web') {
    window.location.assign(data.url);
    return;
  }

  const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);

  if (result.type === 'success') {
    await completeAuthSessionFromUrl(result.url);
    return;
  }

  if (result.type === 'cancel') {
    throw new Error('OAuth cancelled');
  }

  throw new Error('OAuth failed');
}

/** Deep link handler for auth callback when app is opened from background. */
export function listenForAuthCallback(onSuccess: () => void) {
  const handler = ({ url }: { url: string }) => {
    if (
      url.includes('access_token') ||
      url.includes('code=') ||
      url.includes('token_hash=')
    ) {
      completeAuthSessionFromUrl(url).then(onSuccess).catch(console.error);
    }
  };

  const sub = Linking.addEventListener('url', handler);
  Linking.getInitialURL().then((url) => {
    if (url) handler({ url });
  });

  return () => sub.remove();
}

export function isEmailNotConfirmedError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;
  const e = error as { code?: string; message?: string };
  return (
    e.code === 'email_not_confirmed' ||
    (e.message?.toLowerCase().includes('email not confirmed') ?? false)
  );
}

export function isPkceVerifierError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;
  const e = error as { code?: string; name?: string; message?: string };
  return (
    e.code === 'pkce_code_verifier_not_found' ||
    e.name === 'AuthPKCECodeVerifierMissingError' ||
    (e.message?.toLowerCase().includes('pkce code verifier') ?? false) ||
    (e.message?.toLowerCase().includes('code verifier should be non-empty') ?? false)
  );
}

export function isExternalCodeExchangeError(error: unknown): boolean {
  const msg =
    error instanceof Error
      ? error.message
      : typeof error === 'string'
        ? error
        : '';
  return msg.toLowerCase().includes('unable to exchange external code');
}

/** User-friendly OAuth callback errors (Swedish). */
export function formatAuthCallbackError(error: unknown): string {
  if (isPkceVerifierError(error)) {
    return 'Inloggningen avbröts. Försök igen i samma webbläsare utan inkognito, och använd https://medborgarprovet.se (inte www).';
  }
  if (isExternalCodeExchangeError(error)) {
    return 'Google-inloggningen misslyckades. Försök igen i samma webbläsare (inte inkognito). Om felet kvarstår, logga in med e-post i stället.';
  }
  if (error instanceof Error && error.message) {
    if (error.message.includes('Auth callback missing credentials')) {
      return 'Inloggningen kunde inte slutföras. Försök igen.';
    }
    return error.message;
  }
  return 'Inloggningen misslyckades. Försök igen.';
}

/** Remove OAuth query/hash from the address bar after a successful exchange. */
export function clearAuthCallbackUrl() {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return;
  window.history.replaceState({}, document.title, '/auth/callback');
}

/** Wait for session after OAuth redirect. */
export async function waitForAuthSession(maxAttempts = 30, intervalMs = 200) {
  for (let i = 0; i < maxAttempts; i++) {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) throw error;
    if (session) return session;
    await new Promise((r) => setTimeout(r, intervalMs));
  }
  return null;
}
