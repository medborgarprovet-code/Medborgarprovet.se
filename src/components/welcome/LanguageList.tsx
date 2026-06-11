import { View, Pressable, StyleSheet } from 'react-native';
import { Text } from '@/components/ui';
import { useLanguage } from '@/providers/I18nProvider';
import { languages, LanguageCode } from '@/i18n/languages';
import { colors, spacing, theme } from '@/theme';

interface LanguageListProps {
  selected: LanguageCode;
  onSelect: (code: LanguageCode) => void;
  variant?: 'default' | 'brand';
}

export function LanguageList({ selected, onSelect, variant = 'default' }: LanguageListProps) {
  const { changeLanguage } = useLanguage();
  const isBrand = variant === 'brand';

  async function handleSelect(code: LanguageCode) {
    await changeLanguage(code);
    onSelect(code);
  }

  return (
    <View style={[styles.list, isBrand && styles.listBrand]}>
      {languages.map((lang, index) => {
        const isSelected = selected === lang.code;
        const isLast = index === languages.length - 1;

        return (
          <Pressable
            key={lang.code}
            style={({ pressed }) => [
              styles.row,
              !isLast && (isBrand ? styles.rowBorderBrand : styles.rowBorder),
              pressed && (isBrand ? styles.rowPressedBrand : styles.rowPressed),
              isSelected && (isBrand ? styles.rowSelectedBrand : styles.rowSelected),
            ]}
            onPress={() => handleSelect(lang.code as LanguageCode)}
          >
            <View style={styles.rowContent}>
              <Text
                variant="body"
                weight={isSelected ? 'semibold' : 'regular'}
                style={isBrand ? styles.textBrand : undefined}
              >
                {lang.nativeLabel}
              </Text>
              {lang.nativeLabel !== lang.label && (
                <Text
                  variant="caption"
                  style={isBrand ? styles.textBrandMuted : undefined}
                  color={isBrand ? undefined : 'textMuted'}
                >
                  {lang.label}
                </Text>
              )}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    backgroundColor: colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    overflow: 'hidden',
  },
  listBrand: {
    backgroundColor: 'rgba(0, 40, 100, 0.5)',
    borderColor: 'rgba(255, 205, 0, 0.15)',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md + 2,
    paddingHorizontal: spacing.lg,
    minHeight: 60,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  rowBorderBrand: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 205, 0, 0.1)',
  },
  rowPressed: {
    backgroundColor: colors.borderLight,
  },
  rowPressedBrand: {
    backgroundColor: 'rgba(255, 205, 0, 0.06)',
  },
  rowSelected: {
    backgroundColor: colors.primaryLight,
  },
  rowSelectedBrand: {
    backgroundColor: 'rgba(255, 205, 0, 0.12)',
  },
  rowContent: {
    flex: 1,
    gap: 2,
  },
  textBrand: {
    color: colors.brandYellow,
  },
  textBrandMuted: {
    color: 'rgba(255, 205, 0, 0.55)',
  },
});
