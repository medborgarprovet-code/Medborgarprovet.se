import { Pressable, StyleSheet } from 'react-native';
import { Link, type Href } from 'expo-router';
import { Text } from '@/components/ui';
import { colors, spacing } from '@/theme';

interface AuthFooterLinkProps {
  label: string;
  onPress?: () => void;
  href?: Href;
}

export function AuthFooterLink({ label, onPress, href }: AuthFooterLinkProps) {
  const content = (
    <Pressable
      style={({ pressed }) => [styles.wrap, pressed && styles.pressed]}
      onPress={onPress}
    >
      <Text variant="body" style={styles.label}>
        {label}
      </Text>
    </Pressable>
  );

  if (href) {
    return (
      <Link href={href} asChild>
        {content}
      </Link>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  wrap: {
    alignSelf: 'center',
    marginTop: spacing.sm,
    paddingVertical: spacing.sm,
  },
  pressed: {
    opacity: 0.75,
  },
  label: {
    color: colors.brandBlue,
    fontSize: 14,
    fontWeight: '500',
  },
});
