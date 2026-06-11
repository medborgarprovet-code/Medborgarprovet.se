import { type ReactNode, useState } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Pressable,
  Modal,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { Logo } from '@/components/Logo';
import { Text } from '@/components/ui';
import { AuthAnimatedBackground } from '@/components/auth/AuthAnimatedBackground';
import { LanguageList } from '@/components/welcome/LanguageList';
import { useLanguage } from '@/providers/I18nProvider';
import { getLanguageInfo, type LanguageCode } from '@/i18n/languages';
import { colors, spacing, theme } from '@/theme';

interface AuthScreenShellProps {
  children: ReactNode;
  showBack?: boolean;
  title?: string;
  subtitle?: string;
}

export function AuthScreenShell({
  children,
  showBack = true,
  title,
  subtitle,
}: AuthScreenShellProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [languageModalVisible, setLanguageModalVisible] = useState(false);
  const currentLanguage = getLanguageInfo(language);
  const isHome = !showBack;

  return (
    <View style={styles.root}>
      <AuthAnimatedBackground />

      <SafeAreaView style={styles.safe}>
        {showBack ? (
          <Pressable
            style={({ pressed }) => [styles.backBtn, pressed && styles.pressed]}
            onPress={() => router.back()}
            hitSlop={12}
          >
            <View style={styles.backPill}>
              <Ionicons name="chevron-back" size={20} color={colors.brandYellow} />
            </View>
          </Pressable>
        ) : (
          <Pressable
            style={({ pressed }) => [styles.langBtn, pressed && styles.pressed]}
            onPress={() => setLanguageModalVisible(true)}
          >
            <View style={styles.langPill}>
              <Ionicons name="globe-outline" size={16} color={colors.brandYellow} />
              <Text style={styles.langText}>{currentLanguage.nativeLabel}</Text>
              <Ionicons name="chevron-down" size={14} color="rgba(255, 205, 0, 0.7)" />
            </View>
          </Pressable>
        )}

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.flex}
        >
          <ScrollView
            contentContainerStyle={[styles.scroll, isHome && styles.scrollHome]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.content}>
              <View style={[styles.hero, isHome ? styles.heroHome : styles.heroCompact]}>
                <Logo size={isHome ? 'lg' : 'md'} vivid={isHome} />
              </View>

              <View style={styles.card}>
                {(title || subtitle) && (
                  <View style={styles.header}>
                    {title ? (
                      <Text variant="title" align="center" style={styles.title}>
                        {title}
                      </Text>
                    ) : null}
                    {subtitle ? (
                      <Text variant="body" align="center" style={styles.subtitle}>
                        {subtitle}
                      </Text>
                    ) : null}
                  </View>
                )}
                <View style={styles.form}>{children}</View>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>

      {!showBack && (
        <Modal visible={languageModalVisible} animationType="fade" transparent>
          <Pressable style={styles.modalBg} onPress={() => setLanguageModalVisible(false)}>
            <Pressable style={styles.modalSheet} onPress={(e) => e.stopPropagation()}>
              <View style={styles.modalHandle} />
              <Text style={styles.modalTitle}>{t('auth.chooseLanguage')}</Text>
              <LanguageList
                selected={language as LanguageCode}
                onSelect={() => setLanguageModalVisible(false)}
                variant="brand"
              />
            </Pressable>
          </Pressable>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.brandBlue,
  },
  safe: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  backBtn: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.lg,
    zIndex: 10,
  },
  backPill: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 205, 0, 0.2)',
  },
  langBtn: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.lg,
    zIndex: 10,
  },
  langPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: theme.radius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 205, 0, 0.25)',
  },
  langText: {
    color: colors.brandYellow,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  pressed: {
    opacity: 0.75,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  scrollHome: {
    justifyContent: 'center',
    paddingTop: spacing.xl,
  },
  content: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
  },
  hero: {
    alignItems: 'center',
    width: '100%',
  },
  heroHome: {
    marginBottom: -spacing.sm,
  },
  heroCompact: {
    paddingTop: spacing.xxxl + spacing.lg,
    paddingBottom: spacing.md,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: theme.radius.xxl,
    padding: spacing.lg + 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.8)',
    ...theme.shadow.sheet,
    ...Platform.select({
      web: { boxShadow: '0 24px 48px rgba(0, 26, 51, 0.18)' } as object,
    }),
  },
  header: {
    gap: spacing.xs,
    marginBottom: spacing.lg,
  },
  title: {
    color: colors.brandBlue,
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.textSecondary,
    lineHeight: 22,
    fontSize: 15,
  },
  form: {
    gap: spacing.md,
  },
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0, 30, 60, 0.72)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: colors.brandBlue,
    borderTopLeftRadius: theme.radius.xxl,
    borderTopRightRadius: theme.radius.xxl,
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
    gap: spacing.md,
    ...theme.shadow.sheet,
  },
  modalHandle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 205, 0, 0.35)',
    marginBottom: spacing.xs,
  },
  modalTitle: {
    color: colors.brandYellow,
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },
});
