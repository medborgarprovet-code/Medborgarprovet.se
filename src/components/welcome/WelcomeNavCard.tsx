import { Pressable, PressableProps, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '@/components/ui';
import { colors, spacing } from '@/theme';

interface WelcomeNavCardProps extends Omit<PressableProps, 'style'> {
  title: string;
  variant?: 'primary' | 'secondary';
}

export function WelcomeNavCard({
  title,
  variant = 'primary',
  ...props
}: WelcomeNavCardProps) {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        isPrimary && styles.cardPrimary,
        pressed && styles.pressed,
      ]}
      {...props}
    >
      <Text
        variant="body"
        weight="semibold"
        style={[styles.title, isPrimary ? styles.titlePrimary : styles.titleSecondary]}
      >
        {title}
      </Text>
      <Ionicons
        name="arrow-forward"
        size={18}
        color={isPrimary ? colors.brandBlue : 'rgba(0, 94, 184, 0.45)'}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    minHeight: 60,
    paddingHorizontal: spacing.lg + 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.95)',
    ...Platform.select({
      ios: {
        shadowColor: '#001A33',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.14,
        shadowRadius: 16,
      },
      android: { elevation: 6 },
      web: { boxShadow: '0 6px 24px rgba(0, 26, 51, 0.12)' } as object,
    }),
  },
  cardPrimary: {
    minHeight: 62,
  },
  title: {
    fontSize: 16,
    letterSpacing: 0.25,
  },
  titlePrimary: {
    color: colors.brandBlue,
  },
  titleSecondary: {
    color: colors.brandBlue,
    opacity: 0.88,
  },
  pressed: {
    opacity: 0.94,
  },
});
