/**
 * IntensitySlider — slider d'intensité 0–10 (PROJECT_SPEC §4.5).
 *
 * Valeur affichée « 7 /10 », libellés « à peine — intense » aux extrémités.
 * Pas de score, pas de récompense : c'est un curseur de ressenti. Snap aux
 * entiers, déplacement organique (sans rebond).
 */

import { type StyleProp, View, type ViewStyle } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { Text } from '@/components/ui/text';
import { Duration, Ease } from '@/theme/motion';
import { Spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/theme-context';

const STEPS = 10;
const THUMB = 28;
const TRACK_H = 8;

export type IntensitySliderProps = {
  /** Valeur courante (0–10). Composant contrôlé. */
  value: number;
  onChange: (value: number) => void;
  /** Teinte du remplissage (hex). Par défaut l'accent du thème. */
  color?: string;
  minLabel?: string;
  maxLabel?: string;
  /** Libellé d'accessibilité (ex. « Intensité — Stressé »). */
  label?: string;
  style?: StyleProp<ViewStyle>;
};

export function IntensitySlider({
  value,
  onChange,
  color,
  minLabel = 'à peine',
  maxLabel = 'intense',
  label,
  style,
}: IntensitySliderProps) {
  const { colors } = useTheme();
  const fill = color ?? colors.accent;

  const trackWidth = useSharedValue(0);
  const lastEmitted = useSharedValue(value);

  const emit = (x: number) => {
    'worklet';
    const w = trackWidth.value;
    if (w <= 0) return;
    const ratio = Math.max(0, Math.min(1, x / w));
    const next = Math.round(ratio * STEPS);
    if (next !== lastEmitted.value) {
      lastEmitted.value = next;
      runOnJS(onChange)(next);
    }
  };

  // activeOffsetX : le slider ne réclame que les gestes HORIZONTAUX, laissant les
  // gestes verticaux au parent (scroll du questionnaire, swipe-bas du lecteur).
  const pan = Gesture.Pan()
    .activeOffsetX([-8, 8])
    .onBegin((e) => emit(e.x))
    .onUpdate((e) => emit(e.x));

  // Position animée pilotée par `value` (déplacement doux à chaque pas).
  const progress = useDerivedValue(() =>
    withTiming(value / STEPS, { duration: Duration.fast, easing: Ease.organic }),
  );

  const fillStyle = useAnimatedStyle(() => ({
    width: progress.value * Math.max(0, trackWidth.value - THUMB) + THUMB / 2,
  }));
  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: progress.value * Math.max(0, trackWidth.value - THUMB) }],
  }));

  return (
    <View style={[{ gap: Spacing.sm }, style]}>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
        <Text variant="mono" color="textSecondary" style={{ fontVariant: ['tabular-nums'] }}>
          {`${value} /10`}
        </Text>
      </View>

      <GestureDetector gesture={pan}>
        <View
          accessibilityRole="adjustable"
          accessibilityLabel={label ?? 'Intensité'}
          accessibilityValue={{ min: 0, max: STEPS, now: value, text: `${value} sur 10` }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={(e) => {
            if (e.nativeEvent.actionName === 'increment') onChange(Math.min(STEPS, value + 1));
            else if (e.nativeEvent.actionName === 'decrement') onChange(Math.max(0, value - 1));
          }}
          onLayout={(e) => {
            trackWidth.value = e.nativeEvent.layout.width;
          }}
          style={{ height: THUMB, justifyContent: 'center' }}>
          <View style={{ height: TRACK_H, borderRadius: TRACK_H / 2, backgroundColor: colors.surfaceMuted }} />
          <Animated.View
            style={[
              { position: 'absolute', left: 0, height: TRACK_H, borderRadius: TRACK_H / 2, backgroundColor: fill },
              fillStyle,
            ]}
          />
          <Animated.View
            style={[
              {
                position: 'absolute',
                left: 0,
                width: THUMB,
                height: THUMB,
                borderRadius: THUMB / 2,
                backgroundColor: colors.background,
                borderWidth: 2,
                borderColor: fill,
              },
              thumbStyle,
            ]}
          />
        </View>
      </GestureDetector>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text variant="bodySm" color="textMuted">
          {minLabel}
        </Text>
        <Text variant="bodySm" color="textMuted">
          {maxLabel}
        </Text>
      </View>
    </View>
  );
}
