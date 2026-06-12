/**
 * Arc de progression circulaire du lecteur (D2).
 * SVG <Circle> + strokeDashoffset animé. PAS le gradient du Halo (qui ne fait
 * que la lueur respirante).
 */

import { useEffect } from 'react';
import Animated, { useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { Duration, Ease } from '@/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export type ProgressArcProps = {
  /** 0..1 */
  progress: number;
  size?: number;
  strokeWidth?: number;
  color: string;
  trackColor: string;
};

export function ProgressArc({ progress, size = 248, strokeWidth = 3, color, trackColor }: ProgressArcProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const animated = useSharedValue(0);
  useEffect(() => {
    animated.value = withTiming(Math.max(0, Math.min(1, progress)), {
      duration: Duration.base,
      easing: Ease.organic,
    });
  }, [progress, animated]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - animated.value),
  }));

  return (
    <Svg width={size} height={size} style={{ transform: [{ rotate: '-90deg' }] }}>
      <Circle cx={size / 2} cy={size / 2} r={radius} stroke={trackColor} strokeWidth={strokeWidth} fill="none" />
      <AnimatedCircle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={circumference}
        animatedProps={animatedProps}
      />
    </Svg>
  );
}
