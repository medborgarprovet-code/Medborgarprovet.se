import { Pressable, Text, type ViewStyle } from 'react-native';
import { cn } from '@/components/kit/cn';
import { theme } from '@/theme';

export function ForumChip({
  label,
  active,
  onPress,
  compact,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
  compact?: boolean;
}) {
  const shadow: ViewStyle | undefined = active
    ? active && compact
      ? theme.shadow.sm
      : theme.shadow.md
    : undefined;

  return (
    <Pressable
      onPress={onPress}
      className={cn(
        'rounded-full border',
        compact ? 'px-3 py-1.5' : 'px-4 py-2',
        active ? 'border-primary bg-primary shadow-button' : 'border-border/60 bg-card shadow-card',
      )}
      style={shadow}
    >
      <Text
        className={cn(
          'font-medium',
          compact ? 'text-xs' : 'text-sm',
          active ? 'text-primary-foreground' : 'text-foreground',
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}
