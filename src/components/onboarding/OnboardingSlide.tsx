import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui';
import { colors, spacing, theme } from '@/theme';

interface OnboardingSlideProps {
  emoji: string;
  title: string;
  description: string;
  accent?: boolean;
}

export function OnboardingSlide({
  emoji,
  title,
  description,
  accent = false,
}: OnboardingSlideProps) {
  return (
    <View style={styles.container}>
      <View style={[styles.iconWrap, accent && styles.iconWrapAccent]}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>
      <Text variant="title" align="center" style={styles.title}>
        {title}
      </Text>
      <Text variant="body" color="textSecondary" align="center" style={styles.description}>
        {description}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
  },
  iconWrap: {
    width: 120,
    height: 120,
    borderRadius: theme.radius.xl,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  iconWrapAccent: {
    backgroundColor: colors.accentLight,
  },
  emoji: {
    fontSize: 52,
    lineHeight: 60,
  },
  title: {
    maxWidth: 300,
  },
  description: {
    maxWidth: 320,
    lineHeight: 24,
  },
});
