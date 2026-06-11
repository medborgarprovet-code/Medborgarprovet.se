import { View, StyleSheet } from 'react-native';
import { colors } from '@/theme';

export function BackgroundDecor() {
  return (
    <View style={styles.container} pointerEvents="none">
      <View style={[styles.blob, styles.blobPrimary]} />
      <View style={[styles.blob, styles.blobAccent]} />
      <View style={[styles.blob, styles.blobSoft]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    borderRadius: 999,
  },
  blobPrimary: {
    width: 280,
    height: 280,
    backgroundColor: colors.primaryLight,
    top: -80,
    right: -60,
    opacity: 0.7,
  },
  blobAccent: {
    width: 160,
    height: 160,
    backgroundColor: colors.accentLight,
    bottom: 120,
    left: -40,
    opacity: 0.9,
  },
  blobSoft: {
    width: 100,
    height: 100,
    backgroundColor: colors.primaryLight,
    bottom: -20,
    right: 40,
    opacity: 0.5,
  },
});
