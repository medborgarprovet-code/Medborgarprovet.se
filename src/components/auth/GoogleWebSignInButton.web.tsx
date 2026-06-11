import { View, StyleSheet } from 'react-native';
import { GoogleLogin, type CredentialResponse } from '@react-oauth/google';
import { config, isGoogleWebSignInEnabled } from '@/lib/config';
import { supabase } from '@/lib/supabase';
import type { GoogleWebSignInButtonProps } from './GoogleWebSignInButton.types';

async function signInWithGoogleCredential(credential: string) {
  const { error } = await supabase.auth.signInWithIdToken({
    provider: 'google',
    token: credential,
  });
  if (error) throw error;
}

/** Web-only Google button — uses ID token (no redirect / PKCE). */
export function GoogleWebSignInButton({
  disabled,
  onSuccess,
  onError,
}: GoogleWebSignInButtonProps) {
  if (!isGoogleWebSignInEnabled()) {
    return null;
  }

  async function handleSuccess(response: CredentialResponse) {
    if (!response.credential) {
      onError('Google-inloggningen misslyckades.');
      return;
    }
    try {
      await signInWithGoogleCredential(response.credential);
      onSuccess();
    } catch (e) {
      onError(
        e instanceof Error ? e.message : 'Google-inloggningen misslyckades.',
      );
    }
  }

  return (
    <View style={[styles.wrap, disabled && styles.disabled]} pointerEvents={disabled ? 'none' : 'auto'}>
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => onError('Google-inloggningen avbröts.')}
        useOneTap={false}
        theme="outline"
        size="large"
        text="continue_with"
        shape="pill"
        width={360}
        locale="sv"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    width: '100%',
  },
  disabled: {
    opacity: 0.5,
  },
});
