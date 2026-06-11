import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { colors, spacing, theme } from '@/theme';

type AuthMode = 'login' | 'register';

export function AuthModeToggle({
  mode,
  loginLabel,
  registerLabel,
  onChange,
}: {
  mode: AuthMode;
  loginLabel: string;
  registerLabel: string;
  onChange: (mode: AuthMode) => void;
}) {
  return (
    <View style={styles.track}>
      <Pressable
        style={[styles.segment, mode === 'login' && styles.segmentActive]}
        onPress={() => onChange('login')}
      >
        <Text
          variant="body"
          weight={mode === 'login' ? 'bold' : 'regular'}
          style={[styles.label, mode === 'login' && styles.labelActive]}
        >
          {loginLabel}
        </Text>
      </Pressable>
      <Pressable
        style={[styles.segment, mode === 'register' && styles.segmentActive]}
        onPress={() => onChange('register')}
      >
        <Text
          variant="body"
          weight={mode === 'register' ? 'bold' : 'regular'}
          style={[styles.label, mode === 'register' && styles.labelActive]}
        >
          {registerLabel}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    backgroundColor: colors.borderLight,
    borderRadius: theme.radius.lg,
    padding: 4,
    marginBottom: spacing.lg,
  },
  segment: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm + 2,
    borderRadius: theme.radius.md,
  },
  segmentActive: {
    backgroundColor: colors.brandBlue,
    ...theme.shadow.sm,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 15,
  },
  labelActive: {
    color: '#FFFFFF',
  },
});
