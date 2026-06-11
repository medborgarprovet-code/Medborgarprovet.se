import { Platform, View } from 'react-native';
import type { ReactNode } from 'react';
import { cn } from '@/components/kit/cn';

/** White content panel — gives logged-in web pages a proper website feel. */
export function WebPagePanel({
  children,
  className,
  flush,
}: {
  children: ReactNode;
  className?: string;
  /** Skip outer panel chrome (e.g. forum lists that bring their own cards). */
  flush?: boolean;
}) {
  if (Platform.OS !== 'web') return children;
  if (flush) {
    return <View className={cn('w-full', className)}>{children}</View>;
  }
  return <View className={cn('web-page-panel w-full', className)}>{children}</View>;
}
