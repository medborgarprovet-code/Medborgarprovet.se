import { Pressable, PressableProps, StyleSheet, Platform, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '@/components/ui';
import { colors, spacing, theme } from '@/theme';

type Provider = 'email' | 'google' | 'apple';

interface AuthOptionButtonProps extends Omit<PressableProps, 'style'> {
  provider: Provider;
  title: string;
}

const icons: Record<Provider, keyof typeof Ionicons.glyphMap> = {
  email: 'mail-outline',
  google: 'logo-google',
  apple: 'logo-apple',
};

export function AuthOptionButton({ provider, title, ...props }: AuthOptionButtonProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      {...props}
    >
      <Ionicons
        name={icons[provider]}
        size={20}
        color={provider === 'apple' ? colors.text : colors.brandBlue}
      />
      <Text variant="body" weight="semibold" style={styles.title}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm + 2,
    backgroundColor: colors.background,
    borderRadius: theme.radius.lg,
    minHeight: 54,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: {
    backgroundColor: colors.borderLight,
    borderColor: colors.brandBlue,
  },
  title: {
    color: colors.text,
    fontSize: 15,
    letterSpacing: 0.15,
  },
});
