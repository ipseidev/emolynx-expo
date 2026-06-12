/**
 * ProgressDots — indicateur de progression sobre (carrousel, SOS).
 * Le point actif s'allonge en douceur (transition organique, sans rebond).
 */

import { type StyleProp, View, type ViewStyle } from 'react-native';
import Animated, { LinearTransition } from 'react-native-reanimated';

import { Duration } from '@/theme/motion';
import { Spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/theme-context';

export type ProgressDotsProps = {
  count: number;
  activeIndex: number;
  /** Teinte du point actif (par défaut l'accent). */
  color?: string;
  style?: StyleProp<ViewStyle>;
};

export function ProgressDots({ count, activeIndex, color, style }: ProgressDotsProps) {
  const { colors } = useTheme();
  const tint = color ?? colors.accent;

  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }, style]}>
      {Array.from({ length: count }).map((_, i) => {
        const active = i === activeIndex;
        return (
          <Animated.View
            key={i}
            layout={LinearTransition.duration(Duration.fast)}
            style={{
              height: 6,
              width: active ? 22 : 6,
              borderRadius: 3,
              backgroundColor: active ? tint : colors.borderStrong,
            }}
          />
        );
      })}
    </View>
  );
}
