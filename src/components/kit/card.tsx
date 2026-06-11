import { View, Text, type ViewProps, type TextProps, type ViewStyle } from 'react-native';
import { cn } from './cn';
import { theme } from '@/theme';

export type CardElevation = 'none' | 'sm' | 'md' | 'lg';

const elevationStyle: Record<CardElevation, ViewStyle> = {
  none: {},
  sm: theme.shadow.sm,
  md: theme.shadow.md,
  lg: theme.shadow.lg,
};

const elevationClass: Record<CardElevation, string> = {
  none: '',
  sm: 'shadow-card',
  md: 'shadow-card',
  lg: 'shadow-card-lg',
};

export function Card({
  className,
  elevation = 'md',
  style,
  ...props
}: ViewProps & { className?: string; elevation?: CardElevation }) {
  return (
    <View
      className={cn(
        'rounded-2xl border border-border/40 bg-card',
        elevationClass[elevation],
        className,
      )}
      style={[elevationStyle[elevation], style]}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ViewProps & { className?: string }) {
  return <View className={cn('gap-1.5 p-5', className)} {...props} />;
}

export function CardContent({ className, ...props }: ViewProps & { className?: string }) {
  return <View className={cn('p-5 pt-0', className)} {...props} />;
}

export function CardFooter({ className, ...props }: ViewProps & { className?: string }) {
  return (
    <View className={cn('flex-row items-center p-5 pt-0', className)} {...props} />
  );
}

export function CardTitle({ className, ...props }: TextProps & { className?: string }) {
  return (
    <Text
      className={cn('text-lg font-semibold text-card-foreground', className)}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: TextProps & { className?: string }) {
  return <Text className={cn('text-sm text-muted-foreground', className)} {...props} />;
}
