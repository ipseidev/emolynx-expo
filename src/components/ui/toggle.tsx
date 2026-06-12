/**
 * Toggle — interrupteur brandé sobre (déplacement doux du curseur, sans rebond).
 */

import { Pressable } from 'react-native';
import Animated, { useAnimatedStyle, useDerivedValue, withTiming } from 'react-native-reanimated';

import { Duration, Ease, Radius, useTheme } from '@/theme';

export type ToggleProps = {
  value: boolean;
  onChange: (value: boolean) => void;
  accessibilityLabel?: string;
  disabled?: boolean;
};

export function Toggle({ value, onChange, accessibilityLabel, disabled }: ToggleProps) {
  const { colors } = useTheme();
  const t = useDerivedValue(() => withTiming(value ? 1 : 0, { duration: Duration.fast, easing: Ease.organic }));
  const knob = useAnimatedStyle(() => ({ transform: [{ translateX: t.value * 20 }] }));

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled: !!disabled }}
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
      onPress={() => onChange(!value)}
      hitSlop={8}
      style={disabled ? { opacity: 0.5 } : undefined}>
      <Animated.View
        style={{
          width: 48,
          height: 28,
          borderRadius: Radius.pill,
          padding: 4,
          justifyContent: 'center',
          backgroundColor: value ? colors.accent : colors.surfaceMuted,
        }}>
        <Animated.View
          style={[{ width: 20, height: 20, borderRadius: Radius.pill, backgroundColor: colors.background }, knob]}
        />
      </Animated.View>
    </Pressable>
  );
}
