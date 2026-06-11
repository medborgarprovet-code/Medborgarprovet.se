import {
  Pressable,
  PressableProps,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
} from 'react-native';
import { colors, spacing, theme } from '@/theme';
import { Text } from './Text';

type Variant = 'primary' | 'secondary' | 'accent' | 'ghost' | 'outline';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<PressableProps, 'style'> {
  title: string;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

const sizeStyles: Record<Size, ViewStyle> = {
  sm: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md, minHeight: 40 },
  md: { paddingVertical: spacing.md - 2, paddingHorizontal: spacing.lg, minHeight: 48 },
  lg: { paddingVertical: spacing.md + 4, paddingHorizontal: spacing.xl, minHeight: 56 },
};

const variantStyles: Record<
  Variant,
  { container: ViewStyle; textColor: keyof typeof colors }
> = {
  primary: {
    container: { backgroundColor: colors.primary },
    textColor: 'textInverse',
  },
  secondary: {
    container: { backgroundColor: colors.primaryLight },
    textColor: 'primary',
  },
  accent: {
    container: { backgroundColor: colors.accent },
    textColor: 'text',
  },
  ghost: {
    container: { backgroundColor: 'transparent' },
    textColor: 'primary',
  },
  outline: {
    container: {
      backgroundColor: 'transparent',
      borderWidth: 1.5,
      borderColor: colors.border,
    },
    textColor: 'text',
  },
};

export function Button({
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  disabled,
  style,
  ...props
}: ButtonProps) {
  const v = variantStyles[variant];
  const isDisabled = disabled || loading;

  return (
    <Pressable
      style={({ pressed }) => [
        styles.base,
        sizeStyles[size],
        v.container,
        fullWidth && styles.fullWidth,
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
      disabled={isDisabled}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? colors.textInverse : colors.primary}
        />
      ) : (
        <Text variant="body" weight="semibold" color={v.textColor} align="center">
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  fullWidth: {
    width: '100%',
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  disabled: {
    opacity: 0.5,
  },
});
