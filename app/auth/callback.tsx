import { useEffect, useState } from 'react';
import { View, ActivityIndicator, Text, Platform, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import * as Linking from 'expo-linking';
import {
  clearAuthCallbackUrl,
  completeAuthSessionFromUrl,
  formatAuthCallbackError,
  waitForAuthSession,
} from '@/lib/oauth';
import { goToPlatformHome } from '@/lib/platform-routing';
import { colors } from '@/theme';

/** OAuth / email verification redirect target — completes session before routing. */
export default function AuthCallbackScreen() {
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function finish() {
      try {
        if (Platform.OS === 'web' && typeof window !== 'undefined') {
          const href = window.location.href;
          const parsed = new URL(href);
          const params = parsed.searchParams;
          const oauthError = params.get('error_description') ?? params.get('error');
          if (oauthError) {
            throw new Error(decodeURIComponent(oauthError.replace(/\+/g, ' ')));
          }

          const hasAuthParams =
            params.has('code') ||
            params.has('token_hash') ||
            parsed.hash.includes('access_token');

          if (hasAuthParams) {
            await completeAuthSessionFromUrl(href);
            clearAuthCallbackUrl();
          }

          const session = await waitForAuthSession();
          if (cancelled) return;
          if (session) {
            goToPlatformHome();
          } else if (params.has('code')) {
            throw new Error('PKCE code verifier not found in storage');
          } else {
            router.replace('/landing');
          }
          return;
        }

        const url = await Linking.getInitialURL();
        if (url) {
          await completeAuthSessionFromUrl(url);
        }

        const session = await waitForAuthSession();
        if (cancelled) return;

        if (session) {
          goToPlatformHome();
        } else {
          router.replace('/landing');
        }
      } catch (e) {
        if (cancelled) return;
        setError(formatAuthCallbackError(e));
        setTimeout(() => router.replace('/landing'), 4000);
      }
    }

    finish();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator color={colors.brandYellow} />
      <Text style={styles.hint}>Slutför inloggning…</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brandBlue,
    gap: 16,
    padding: 24,
  },
  hint: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
  },
  error: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
  },
});
