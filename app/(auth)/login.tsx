import { useEffect, useState } from 'react';
import { View, StyleSheet, Platform, Pressable } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Text } from '@/components/ui';
import { AuthScreenShell } from '@/components/auth/AuthScreenShell';
import { AuthModeToggle } from '@/components/auth/AuthModeToggle';
import { AuthField } from '@/components/auth/AuthField';
import { AuthSubmitButton } from '@/components/auth/AuthSubmitButton';
import { AuthOptionButton } from '@/components/auth/AuthOptionButton';
import { AuthFooterLink } from '@/components/auth/AuthFooterLink';
import { useAuth } from '@/providers/AuthProvider';
import { isEmailNotConfirmedError } from '@/lib/oauth';
import { isGoogleWebSignInEnabled } from '@/lib/config';
import { GoogleWebSignInButton } from '@/components/auth/GoogleWebSignInButton';
import { goToPlatformHome } from '@/lib/platform-routing';
import { colors, spacing } from '@/theme';

type AuthMode = 'login' | 'register';

export default function LoginScreen() {
  const { t } = useTranslation();
  const { mode } = useLocalSearchParams<{ mode?: string }>();
  const { signIn, signUp, signInWithGoogle, signInWithApple, resendVerificationEmail } = useAuth();
  const [authMode, setAuthMode] = useState<AuthMode>(mode === 'register' ? 'register' : 'login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<string | null>(null);
  const [showResendVerification, setShowResendVerification] = useState(false);

  useEffect(() => {
    if (mode === 'register') setAuthMode('register');
  }, [mode]);

  const isLogin = authMode === 'login';

  function switchMode(next: AuthMode) {
    setAuthMode(next);
    setError('');
    setInfo('');
    setShowResendVerification(false);
  }

  async function handleSubmit() {
    setError('');
    setInfo('');
    setShowResendVerification(false);
    setLoading(true);
    try {
      if (isLogin) {
        await signIn(email.trim(), password);
        goToPlatformHome();
      } else {
        const { needsEmailVerification } = await signUp(email.trim(), password);
        if (needsEmailVerification) {
          setInfo(t('auth.verifyEmailSent'));
        } else {
          goToPlatformHome();
        }
      }
    } catch (e) {
      if (isLogin && isEmailNotConfirmedError(e)) {
        setError(t('auth.emailNotConfirmed'));
        setShowResendVerification(true);
      } else {
        setError(
          e instanceof Error
            ? e.message
            : t(isLogin ? 'auth.loginFailed' : 'auth.registerFailed'),
        );
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleResendVerification() {
    if (!email.trim()) return;
    setError('');
    setLoading(true);
    try {
      await resendVerificationEmail(email.trim());
      setInfo(t('auth.verificationResent'));
      setShowResendVerification(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : t('common.error'));
    } finally {
      setLoading(false);
    }
  }

  async function handleOAuth(provider: 'google' | 'apple', fn: () => Promise<void>) {
    setError('');
    setInfo('');
    setOauthLoading(provider);
    try {
      await fn();
      if (Platform.OS !== 'web') {
        goToPlatformHome();
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : t('common.error');
      if (msg !== 'OAuth cancelled') setError(msg);
    } finally {
      setOauthLoading(null);
    }
  }

  return (
    <AuthScreenShell
      showBack={false}
      title={t(isLogin ? 'auth.loginTitle' : 'auth.registerTitle')}
      subtitle={t(isLogin ? 'auth.loginSubtitle' : 'auth.registerSubtitle')}
    >
      <AuthModeToggle
        mode={authMode}
        loginLabel={t('auth.login')}
        registerLabel={t('auth.register')}
        onChange={switchMode}
      />

      {isLogin && (
        <>
          <View style={styles.oauth}>
            {Platform.OS === 'web' && isGoogleWebSignInEnabled() ? (
              <GoogleWebSignInButton
                label={t('auth.continueWithGoogle')}
                disabled={oauthLoading !== null || loading}
                onSuccess={() => goToPlatformHome()}
                onError={setError}
              />
            ) : (
              <AuthOptionButton
                provider="google"
                title={t('auth.continueWithGoogle')}
                disabled={oauthLoading !== null || loading}
                onPress={() => handleOAuth('google', signInWithGoogle)}
              />
            )}
            {Platform.OS === 'ios' && (
              <AuthOptionButton
                provider="apple"
                title={t('auth.continueWithApple')}
                disabled={oauthLoading !== null || loading}
                onPress={() => handleOAuth('apple', signInWithApple)}
              />
            )}
          </View>

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text variant="caption" style={styles.dividerText}>
              {t('auth.orWithEmail')}
            </Text>
            <View style={styles.dividerLine} />
          </View>
        </>
      )}

      <AuthField
        icon="mail-outline"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        autoComplete="email"
        placeholder={t('auth.emailPlaceholder')}
      />

      <AuthField
        icon="lock-closed-outline"
        isPassword
        value={password}
        onChangeText={setPassword}
        autoComplete={isLogin ? 'password' : 'new-password'}
        placeholder={isLogin ? t('auth.passwordPlaceholder') : t('auth.passwordHint')}
        onSubmitEditing={handleSubmit}
      />

      {error ? (
        <View style={styles.errorWrap}>
          <Text variant="caption" style={styles.errorText}>
            {error}
          </Text>
        </View>
      ) : null}

      {info ? (
        <View style={styles.infoWrap}>
          <Text variant="caption" style={styles.infoText}>
            {info}
          </Text>
        </View>
      ) : null}

      {showResendVerification ? (
        <AuthFooterLink
          label={t('auth.resendVerification')}
          onPress={handleResendVerification}
        />
      ) : null}

      <AuthSubmitButton
        title={t(isLogin ? 'auth.login' : 'auth.register')}
        onPress={handleSubmit}
        loading={loading}
      />

      {isLogin && (
        <AuthFooterLink
          label={t('auth.forgotPassword')}
          onPress={() => router.push('/(auth)/forgot-password')}
        />
      )}

      <View style={styles.legalRow}>
        <Text variant="caption" style={styles.legalText}>
          {t('auth.legalPrefix')}{' '}
        </Text>
        <Pressable onPress={() => router.push('/villkor')} hitSlop={6}>
          <Text variant="caption" weight="semibold" style={styles.legalLink}>
            {t('auth.termsOfService')}
          </Text>
        </Pressable>
        <Text variant="caption" style={styles.legalText}>
          {' '}{t('auth.legalAnd')}{' '}
        </Text>
        <Pressable onPress={() => router.push('/integritetspolicy')} hitSlop={6}>
          <Text variant="caption" weight="semibold" style={styles.legalLink}>
            {t('auth.privacyPolicy')}
          </Text>
        </Pressable>
      </View>
    </AuthScreenShell>
  );
}

const styles = StyleSheet.create({
  oauth: {
    gap: spacing.sm,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginVertical: spacing.xs,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    color: colors.textMuted,
    letterSpacing: 0.4,
    fontSize: 12,
    textTransform: 'uppercase',
  },
  errorWrap: {
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.2)',
  },
  errorText: {
    color: colors.error,
    textAlign: 'center',
  },
  infoWrap: {
    backgroundColor: 'rgba(27, 110, 194, 0.08)',
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(27, 110, 194, 0.2)',
  },
  infoText: {
    color: colors.primary,
    textAlign: 'center',
  },
  legalRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.lg,
    paddingHorizontal: spacing.sm,
  },
  legalText: {
    color: colors.textMuted,
    fontSize: 12,
    textAlign: 'center',
  },
  legalLink: {
    color: colors.brandBlue,
    fontSize: 12,
  },
});
