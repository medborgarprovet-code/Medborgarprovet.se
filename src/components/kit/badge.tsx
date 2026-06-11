import { View } from 'react-native';
import type { ReactNode } from 'react';
import { cn } from './cn';
import { renderTextChildren } from './text-children';

export type BadgeVariant =
  | 'default'
  | 'secondary'
  | 'outline'
  | 'success'
  | 'destructive';

const container: Record<BadgeVariant, string> = {
  default: 'bg-primary',
  secondary: 'bg-secondary',
  outline: 'border border-border bg-transparent',
  success: 'bg-transparent border border-[#22c55e]',
  destructive: 'bg-destructive',
};

const text: Record<BadgeVariant, string> = {
  default: 'text-primary-foreground',
  secondary: 'text-secondary-foreground',
  outline: 'text-foreground',
  success: 'text-[#15803d]',
  destructive: 'text-destructive-foreground',
};

export function Badge({
  variant = 'default',
  className,
  textClassName,
  children,
}: {
  variant?: BadgeVariant;
  className?: string;
  textClassName?: string;
  children?: ReactNode;
}) {
  return (
    <View
      className={cn(
        'flex-row items-center self-start gap-1 rounded-full px-2.5 py-0.5',
        container[variant],
        className,
      )}
    >
      {renderTextChildren(
        children,
        cn('text-xs font-semibold', text[variant], textClassName),
      )}
    </View>
  );
}
