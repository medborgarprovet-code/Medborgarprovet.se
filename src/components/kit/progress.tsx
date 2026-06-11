import { View } from 'react-native';
import { cn } from './cn';

export function Progress({
  value,
  className,
  barClassName,
}: {
  value: number;
  className?: string;
  barClassName?: string;
}) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <View
      className={cn('h-2 w-full overflow-hidden rounded-full bg-muted', className)}
    >
      <View
        className={cn('h-full rounded-full bg-primary', barClassName)}
        style={{ width: `${pct}%` }}
      />
    </View>
  );
}
