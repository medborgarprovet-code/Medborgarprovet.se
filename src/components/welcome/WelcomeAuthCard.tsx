import { Pressable, PressableProps, StyleSheet, Platform } from 'react-native';
import { Text } from '@/components/ui';
import { colors, spacing } from '@/theme';

interface WelcomeAuthCardProps extends Omit<PressableProps, 'style'> {
  title: string;
}

export function WelcomeAuthCard({ title, ...props }: WelcomeAuthCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      {...props}
    >
      <Text variant="body" weight="semibold" style={styles.title}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    height: 58,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#001A33',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
      android: { elevation: 4 },
      web: { boxShadow: '0 4px 16px rgba(0, 26, 51, 0.08)' } as object,
    }),
  },
  title: {
    color: colors.brandBlue,
    fontSize: 16,
    letterSpacing: 0.2,
  },
  pressed: {
    opacity: 0.92,
  },
});
