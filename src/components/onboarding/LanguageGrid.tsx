import { View, Pressable, StyleSheet } from 'react-native';
import { Text } from '@/components/ui';
import { useLanguage } from '@/providers/I18nProvider';
import { languages, LanguageCode } from '@/i18n/languages';
import { colors, spacing, theme } from '@/theme';

interface LanguageGridProps {
  selected: LanguageCode;
  onSelect: (code: LanguageCode) => void;
}

export function LanguageGrid({ selected, onSelect }: LanguageGridProps) {
  const { changeLanguage } = useLanguage();

  async function handleSelect(code: LanguageCode) {
    onSelect(code);
    await changeLanguage(code);
  }

  return (
    <View style={styles.grid}>
      {languages.map((lang) => {
        const isSelected = selected === lang.code;
        return (
          <Pressable
            key={lang.code}
            style={[styles.item, isSelected && styles.itemSelected]}
            onPress={() => handleSelect(lang.code as LanguageCode)}
          >
            <Text
              variant="body"
              weight={isSelected ? 'semibold' : 'regular'}
              align="center"
              color={isSelected ? 'primary' : 'text'}
            >
              {lang.nativeLabel}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    justifyContent: 'center',
  },
  item: {
    width: '47%',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: theme.radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  itemSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
});
