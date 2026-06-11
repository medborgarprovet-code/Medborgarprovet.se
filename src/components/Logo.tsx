import { Image, ImageSourcePropType, Dimensions, Platform, StyleSheet } from 'react-native';
import { colors } from '@/theme';

const logoSource = require('../../assets/logo.png');
const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'full' | 'hero' | 'auth';
  source?: ImageSourcePropType;
  /** Boost yellow saturation */
  vivid?: boolean;
}

const widths = {
  sm: 140,
  md: 180,
  lg: 240,
  full: Math.min(SCREEN_WIDTH * 0.82, 360),
  hero: Math.min(SCREEN_WIDTH * 0.92, 440),
  auth: Math.min(SCREEN_WIDTH * 0.94, 480),
};

/**
 * Yellow logo on brandBlue. PNG has transparent background;
 * mixBlendMode 'lighten' hides any leftover dark pixels on blue.
 */
export function Logo({ size = 'md', source = logoSource, vivid = false }: LogoProps) {
  const width = widths[size];

  return (
    <Image
      source={source}
      style={[
        styles.image,
        { width, height: width * 1.08 },
        vivid && styles.vivid,
      ]}
      resizeMode="contain"
      accessibilityLabel="Medborgarprovet"
    />
  );
}

const styles = StyleSheet.create({
  image: {
    backgroundColor: 'transparent',
    mixBlendMode: 'lighten',
    ...Platform.select({
      web: { mixBlendMode: 'lighten' } as object,
    }),
  },
  vivid: {
    tintColor: '#FFE135',
    opacity: 1,
  },
});
