import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { spacing } from '@/theme';

const INTERVAL_MS = 4000;

export function RotatingTagline() {
  const { t } = useTranslation();
  const taglines = t('auth.rotatingTaglines', { returnObjects: true }) as string[];
  const lines = Array.isArray(taglines) ? taglines : [taglines];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (lines.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % lines.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [lines.length]);

  return (
    <Animated.Text
      key={index}
      entering={FadeIn.duration(500)}
      exiting={FadeOut.duration(400)}
      style={styles.text}
    >
      {lines[index]}
    </Animated.Text>
  );
}

const styles = StyleSheet.create({
  text: {
    marginTop: spacing.md,
    color: 'rgba(255, 255, 255, 0.92)',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    maxWidth: 300,
    letterSpacing: 0.15,
    fontWeight: '500',
  },
});
