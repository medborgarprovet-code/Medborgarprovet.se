import { Pressable, PressableProps, StyleSheet, View, ViewStyle } from 'react-native';
import { Text } from '@/components/ui';
import { colors, spacing, theme } from '@/theme';

interface ActionCardProps extends Omit<PressableProps, 'style'> {
  title: string;
  subtitle?: string;
  style?: ViewStyle;
}

export function ActionCard({ title, subtitle, style, ...props }: ActionCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
        style,
      ]}
      {...props}
    >
      <View style={styles.textWrap}>
        <Text variant="body" weight="semibold" color="text">
          {title}
        </Text>
        {subtitle ? (
          <Text variant="caption" color="textSecondary">
            {subtitle}
          </Text>
        ) : null}
      </View>
      <Text variant="body" color="textMuted">
        ›
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: theme.radius.lg,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    minHeight: 64,
    ...theme.shadow.md,
  },
  cardPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.99 }],
  },
  textWrap: {
    flex: 1,
    gap: 2,
  },
});
