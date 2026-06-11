import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

function FloatingBlob({
  size,
  color,
  top,
  left,
  right,
  bottom,
  duration,
  driftX,
  driftY,
  scaleRange = 0.08,
}: {
  size: number;
  color: string;
  top?: number | string;
  left?: number | string;
  right?: number | string;
  bottom?: number | string;
  duration: number;
  driftX: number;
  driftY: number;
  scaleRange?: number;
}) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, { duration, easing: Easing.inOut(Easing.sin) }),
      -1,
      true,
    );
  }, [duration, progress]);

  const animatedStyle = useAnimatedStyle(() => {
    const wave = progress.value;
    const angle = wave * Math.PI * 2;
    return {
      transform: [
        { translateX: Math.sin(angle) * driftX },
        { translateY: Math.cos(angle * 0.85) * driftY },
        { scale: 1 + Math.sin(angle * 1.2) * scaleRange },
      ],
    };
  });

  return (
    <Animated.View
      style={[
        styles.blob,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
          top,
          left,
          right,
          bottom,
        },
        animatedStyle,
      ]}
    />
  );
}

export function AuthAnimatedBackground() {
  const shift = useSharedValue(0);

  useEffect(() => {
    shift.value = withRepeat(
      withTiming(1, { duration: 12000, easing: Easing.inOut(Easing.quad) }),
      -1,
      true,
    );
  }, [shift]);

  const gradientShift = useAnimatedStyle(() => ({
    transform: [
      { translateX: -40 + shift.value * 80 },
      { translateY: -30 + shift.value * 60 },
      { scale: 1.15 + shift.value * 0.1 },
    ],
    opacity: 0.55 + shift.value * 0.2,
  }));

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LinearGradient
        colors={['#005EB8', '#004E9A', '#003D7A']}
        locations={[0, 0.55, 1]}
        style={StyleSheet.absoluteFill}
      />

      <Animated.View style={[styles.gradientLayer, gradientShift]}>
        <LinearGradient
          colors={['rgba(0, 110, 210, 0.55)', 'rgba(0, 62, 122, 0.15)', 'transparent']}
          start={{ x: 0.1, y: 0 }}
          end={{ x: 0.9, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <FloatingBlob
        size={260}
        color="rgba(255, 205, 0, 0.1)"
        top={-90}
        right={-70}
        duration={9000}
        driftX={28}
        driftY={22}
      />
      <FloatingBlob
        size={200}
        color="rgba(255, 255, 255, 0.07)"
        top="22%"
        left={-80}
        duration={11000}
        driftX={24}
        driftY={30}
      />
      <FloatingBlob
        size={180}
        color="rgba(255, 205, 0, 0.07)"
        bottom={-50}
        right={-20}
        duration={8500}
        driftX={20}
        driftY={18}
      />
      <FloatingBlob
        size={140}
        color="rgba(0, 160, 255, 0.12)"
        bottom="18%"
        left="8%"
        duration={10000}
        driftX={16}
        driftY={20}
        scaleRange={0.12}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  gradientLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  blob: {
    position: 'absolute',
  },
});
