import { View, ViewProps, StyleSheet } from 'react-native';
import { colors, spacing, theme } from '@/theme';

type Variant = 'default' | 'elevated' | 'accent';

interface CardProps extends ViewProps {
  variant?: Variant;
  padding?: keyof typeof spacing;
}

const variantStyles: Record<Variant, object> = {
  default: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  elevated: {
    backgroundColor: colors.surfaceElevated,
    ...theme.shadow.md,
  },
  accent: {
    backgroundColor: colors.primaryLight,
    borderWidth: 1,
    borderColor: colors.primary,
    borderLeftWidth: 4,
  },
};

export function Card({
  variant = 'default',
  padding = 'lg',
  style,
  children,
  ...props
}: CardProps) {
  return (
    <View
      style={[
        styles.base,
        variantStyles[variant],
        { padding: spacing[padding] },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: theme.radius.lg,
    overflow: 'hidden',
  },
});
