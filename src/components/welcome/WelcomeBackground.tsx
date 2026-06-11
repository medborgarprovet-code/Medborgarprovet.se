import { View, StyleSheet } from 'react-native';
import { colors } from '@/theme';

/** Flat brand blue — no gradients or decorative shapes */
export function WelcomeBackground() {
  return <View style={styles.base} pointerEvents="none" />;
}

const styles = StyleSheet.create({
  base: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.brandBlue,
  },
});
