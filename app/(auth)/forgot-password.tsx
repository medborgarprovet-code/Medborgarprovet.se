import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Text } from '@/components/ui';
import { AuthScreenShell } from '@/components/auth/AuthScreenShell';
import { AuthField } from '@/components/auth/AuthField';
import { AuthSubmitButton } from '@/components/auth/AuthSubmitButton';
import { AuthFooterLink } from '@/components/auth/AuthFooterLink';
import { useAuth } from '@/providers/AuthProvider';
import { spacing } from '@/theme';

export default function ForgotPasswordScreen() {
  const { t } = useTranslation();
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleReset() {
    setError('');
    setLoading(true);
    try {
      await resetPassword(email.trim());
      setSent(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : t('common.error'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthScreenShell>
      <Text variant="body" align="center" style={styles.subtitle}>
        {sent ? t('auth.resetEmailSent') : t('auth.forgotPasswordSubtitle')}
      </Text>

      {!sent && (
        <>
          <AuthField
            icon="mail-outline"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="email"
            placeholder={t('auth.emailPlaceholder')}
          />

          {error ? (
            <View style={styles.errorWrap}>
              <Text variant="caption" style={styles.errorText}>
                {error}
              </Text>
            </View>
          ) : null}

          <AuthSubmitButton
            title={t('auth.sendResetLink')}
            onPress={handleReset}
            loading={loading}
          />
        </>
      )}

      <AuthFooterLink
        label={t('auth.backToLogin')}
        onPress={() => router.replace('/(auth)/login')}
      />
    </AuthScreenShell>
  );
}

const styles = StyleSheet.create({
  subtitle: {
    color: 'rgba(255, 205, 0, 0.8)',
    marginBottom: spacing.md,
    lineHeight: 24,
    paddingHorizontal: spacing.sm,
  },
  errorWrap: {
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.25)',
  },
  errorText: {
    color: '#FECACA',
    textAlign: 'center',
  },
});
