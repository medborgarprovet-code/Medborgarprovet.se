import { useState } from 'react';
import {
  View,
  TextInput,
  TextInputProps,
  StyleSheet,
  Pressable,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, theme, typography } from '@/theme';

type IconName = keyof typeof Ionicons.glyphMap;

interface AuthFieldProps extends TextInputProps {
  icon: IconName;
  isPassword?: boolean;
}

export function AuthField({ icon, isPassword, style, ...props }: AuthFieldProps) {
  const [visible, setVisible] = useState(false);
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.card, focused && styles.cardFocused]}>
      <View style={[styles.iconWrap, focused && styles.iconWrapFocused]}>
        <Ionicons name={icon} size={20} color={focused ? colors.brandBlue : colors.textMuted} />
      </View>
      <TextInput
        style={[styles.input, style]}
        placeholderTextColor={colors.textMuted}
        secureTextEntry={isPassword && !visible}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        {...props}
      />
      {isPassword && (
        <Pressable
          onPress={() => setVisible((v) => !v)}
          style={styles.eyeBtn}
          hitSlop={8}
        >
          <Ionicons
            name={visible ? 'eye-off-outline' : 'eye-outline'}
            size={20}
            color={colors.textMuted}
          />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: theme.radius.lg,
    minHeight: 56,
    paddingHorizontal: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  cardFocused: {
    borderColor: colors.brandBlue,
    backgroundColor: colors.surface,
    ...theme.shadow.sm,
    ...Platform.select({
      web: { boxShadow: '0 0 0 3px rgba(27, 110, 194, 0.12)' } as object,
    }),
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
    backgroundColor: colors.borderLight,
  },
  iconWrapFocused: {
    backgroundColor: colors.primaryLight,
  },
  input: {
    flex: 1,
    fontFamily: typography.fontFamily,
    fontSize: 16,
    color: colors.text,
    paddingVertical: spacing.sm + 2,
    letterSpacing: 0.1,
  },
  eyeBtn: {
    paddingLeft: spacing.sm,
    padding: spacing.xs,
  },
});
