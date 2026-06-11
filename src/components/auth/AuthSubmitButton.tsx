import {
  Pressable,
  PressableProps,
  StyleSheet,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { Text } from '@/components/ui';
import { colors, spacing, theme } from '@/theme';

interface AuthSubmitButtonProps extends Omit<PressableProps, 'style'> {
  title: string;
  loading?: boolean;
  variant?: 'primary' | 'secondary';
}

export function AuthSubmitButton({
  title,
  loading,
  disabled,
  variant = 'primary',
  ...props
}: AuthSubmitButtonProps) {
  const isDisabled = disabled || loading;
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      style={({ pressed }) => [
        styles.base,
        isPrimary ? styles.primary : styles.secondary,
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
      ]}
      disabled={isDisabled}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? colors.brandBlue : colors.brandYellow} />
      ) : (
        <Text variant="body" weight="bold" style={isPrimary ? styles.primaryLabel : styles.secondaryLabel}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: theme.radius.lg,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xs,
  },
  primary: {
    backgroundColor: colors.brandYellow,
    borderWidth: 1,
    borderColor: 'rgba(255, 205, 0, 0.45)',
    shadowColor: '#F5C518',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.28,
    shadowRadius: 6,
    elevation: 4,
    ...Platform.select({
      web: { boxShadow: '0 3px 8px rgba(245, 197, 24, 0.25)' } as object,
    }),
  },
  secondary: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    ...theme.shadow.sm,
  },
  primaryLabel: {
    color: colors.brandBlue,
    fontSize: 16,
    letterSpacing: 0.3,
  },
  secondaryLabel: {
    color: colors.brandBlue,
    fontSize: 16,
    letterSpacing: 0.25,
  },
  pressed: {
    opacity: 0.92,
    transform: [{ scale: 0.99 }],
  },
  disabled: {
    opacity: 0.6,
  },
});
