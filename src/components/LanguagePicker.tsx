import { View, Pressable, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Text } from '@/components/ui';
import { useLanguage } from '@/providers/I18nProvider';
import { languages, LanguageCode } from '@/i18n/languages';
import { colors, spacing, theme } from '@/theme';

export function LanguagePicker() {
  const { t } = useTranslation();
  const { language, changeLanguage } = useLanguage();

  return (
    <View style={styles.container}>
      <Text variant="heading">{t('profile.language')}</Text>
      <Text variant="body" color="textSecondary" style={styles.description}>
        {t('profile.languageDescription')}
      </Text>
      <View style={styles.list}>
        {languages.map((lang) => {
          const selected = language === lang.code;
          return (
            <Pressable
              key={lang.code}
              style={[styles.option, selected && styles.optionSelected]}
              onPress={() => changeLanguage(lang.code as LanguageCode)}
            >
              <View style={styles.optionText}>
                <Text variant="body" weight={selected ? 'semibold' : 'regular'}>
                  {lang.nativeLabel}
                </Text>
                {lang.nativeLabel !== lang.label && (
                  <Text variant="caption" color="textMuted">
                    {lang.label}
                  </Text>
                )}
              </View>
              {selected && (
                <Text variant="body" color="primary">
                  ✓
                </Text>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  description: {
    marginBottom: spacing.xs,
  },
  list: {
    gap: spacing.sm,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: theme.radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  optionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  optionText: {
    gap: 2,
  },
});
