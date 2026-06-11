import { Pressable, View, ActivityIndicator, type PressableProps, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';
import { cn } from './cn';
import { renderTextChildren } from './text-children';
import { theme } from '@/theme';

export type ButtonVariant =
  | 'default'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'destructive'
  | 'hero';
export type ButtonSize = 'sm' | 'default' | 'lg' | 'icon';

const containerVariant: Record<ButtonVariant, string> = {
  default: 'bg-primary active:opacity-90',
  secondary: 'bg-secondary active:opacity-90',
  outline: 'border border-input bg-transparent active:bg-muted',
  ghost: 'bg-transparent active:bg-muted',
  destructive: 'bg-destructive active:opacity-90',
  hero: 'bg-secondary active:opacity-90',
};

const textVariant: Record<ButtonVariant, string> = {
  default: 'text-primary-foreground',
  secondary: 'text-secondary-foreground',
  outline: 'text-foreground',
  ghost: 'text-foreground',
  destructive: 'text-destructive-foreground',
  hero: 'text-secondary-foreground',
};

const containerSize: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 rounded-xl',
  default: 'h-11 px-5 rounded-xl',
  lg: 'h-12 px-6 rounded-xl',
  icon: 'h-10 w-10 rounded-xl',
};

const shadowVariant: Partial<Record<ButtonVariant, ViewStyle>> = {
  default: theme.shadow.button,
  hero: theme.shadow.gold,
  secondary: theme.shadow.sm,
};

const textSize: Record<ButtonSize, string> = {
  sm: 'text-sm font-semibold',
  default: 'text-base font-semibold',
  lg: 'text-base font-semibold',
  icon: 'text-base font-semibold',
};

export interface ButtonProps extends Omit<PressableProps, 'children'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  className?: string;
  textClassName?: string;
  children?: ReactNode;
}

export function Button({
  variant = 'default',
  size = 'default',
  loading = false,
  disabled,
  className,
  textClassName,
  children,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const txt = cn(textSize[size], textVariant[variant], textClassName);
  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      className={cn(
        'flex-row items-center justify-center gap-2',
        containerSize[size],
        containerVariant[variant],
        variant === 'default' && 'shadow-button',
        variant === 'hero' && 'shadow-gold',
        isDisabled && 'opacity-50',
        className,
      )}
      style={shadowVariant[variant]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator size="small" color="#ffffff" />
      ) : (
        <View className="flex-row items-center justify-center gap-2">
          {renderTextChildren(children, txt)}
        </View>
      )}
    </Pressable>
  );
}
