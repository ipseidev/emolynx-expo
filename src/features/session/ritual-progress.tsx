/**
 * Barre de progression R-I-T-U-A-L (lettre active marquée).
 * Lettres mono + un filet qui se remplit jusqu'à l'étape courante.
 */

import { View } from 'react-native';
import Animated, { useAnimatedStyle, useDerivedValue, withTiming } from 'react-native-reanimated';

import { Text } from '@/components/ui';
import { Duration, Ease, Spacing, useTheme } from '@/theme';
import { withAlpha } from '@/theme/color-utils';

const LETTERS = ['R', 'I', 'T', 'U', 'A', 'L'];

export function RitualProgress({ activeIndex }: { activeIndex: number }) {
  const { colors } = useTheme();
  const ratio = (activeIndex + 1) / LETTERS.length;

  const fill = useDerivedValue(() => withTiming(ratio, { duration: Duration.slow, easing: Ease.organic }));
  const fillStyle = useAnimatedStyle(() => ({ width: `${fill.value * 100}%` }));

  return (
    <View style={{ gap: Spacing.sm }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: Spacing.xs }}>
        {LETTERS.map((l, i) => (
          <Text
            key={l}
            variant="mono"
            color={i === activeIndex ? 'text' : i < activeIndex ? 'textSecondary' : 'textMuted'}>
            {l}
          </Text>
        ))}
      </View>
      <View style={{ height: 2, borderRadius: 1, backgroundColor: withAlpha(colors.text, 0.12), overflow: 'hidden' }}>
        <Animated.View style={[{ height: 2, borderRadius: 1, backgroundColor: colors.accent }, fillStyle]} />
      </View>
    </View>
  );
}
