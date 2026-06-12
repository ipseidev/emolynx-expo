/**
 * BreathTool — guidage respiratoire (G2).
 *
 * Variante `square` (respiration carrée : point qui parcourt les côtés) ou
 * `circle` (cohérence cardiaque : cercle qui respire). Une SEULE valeur animée
 * (`progress`, linéaire dans le temps) pilote le visuel, le compte et l'avancée
 * des phases — pas de dérive. Mouvement linéaire/doux, sans rebond.
 */

import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  runOnJS,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Halo, Icon, Text } from '@/components/ui';
import type { BreathPhase } from '@/features/sos/sos-tools';
import { Layout, Radius, Spacing, useTheme } from '@/theme';
import { withAlpha } from '@/theme/color-utils';

const SIZE = 220;
const DOT = 18;
const MAX_TEMPO = 1.75;

export type BreathToolProps = {
  variant: 'square' | 'circle';
  phases: BreathPhase[];
  guidance: string;
  onQuit: () => void;
  onFinish: () => void;
};

export function BreathTool({ variant, phases, guidance, onQuit, onFinish }: BreathToolProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const tint = colors.sos;

  const [tempo, setTempo] = useState(1);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [count, setCount] = useState(Math.ceil(phases[0].seconds));

  const progress = useSharedValue(0);
  const phaseSV = useSharedValue(0);
  const curSeconds = useSharedValue(phases[0].seconds);

  const phase = phases[phaseIndex];
  const dur = phase.seconds * tempo;

  useEffect(() => {
    phaseSV.value = phaseIndex;
    curSeconds.value = dur;
    setCount(Math.ceil(dur));
    progress.value = 0;
    progress.value = withTiming(1, { duration: dur * 1000, easing: Easing.linear }, (finished) => {
      'worklet';
      // phaseSV.value = la phase qui vient de se terminer ; on passe à la suivante.
      if (finished) runOnJS(setPhaseIndex)((phaseSV.value + 1) % phases.length);
    });
    return () => cancelAnimation(progress);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phaseIndex, tempo]);

  // Compte (secondes restantes) dérivé de la MÊME valeur animée -> pas de dérive.
  useAnimatedReaction(
    () => Math.max(1, Math.ceil((1 - progress.value) * curSeconds.value)),
    (value, previous) => {
      if (value !== previous) runOnJS(setCount)(value);
    },
  );

  const circleStyle = useAnimatedStyle(() => {
    const ph = phases[phaseSV.value];
    const scale = ph.from + (ph.to - ph.from) * progress.value;
    return { transform: [{ scale }] };
  });

  const dotStyle = useAnimatedStyle(() => {
    const side = phaseSV.value % 4;
    const t = progress.value;
    let x = 0;
    let y = 0;
    if (side === 0) {
      x = t * SIZE;
      y = 0;
    } else if (side === 1) {
      x = SIZE;
      y = t * SIZE;
    } else if (side === 2) {
      x = SIZE - t * SIZE;
      y = SIZE;
    } else {
      x = 0;
      y = SIZE - t * SIZE;
    }
    return { transform: [{ translateX: x }, { translateY: y }] };
  });

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: insets.top + Spacing.sm,
        paddingBottom: insets.bottom + Spacing.xl,
        paddingHorizontal: Layout.screenPadding,
      }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Quitter"
          onPress={onQuit}
          hitSlop={12}
          style={({ pressed }) => [{ flexDirection: 'row', alignItems: 'center', gap: Spacing.xs }, pressed && { opacity: 0.7 }]}>
          <Icon name="x" size={20} color="textSecondary" />
          <Text variant="mono" color="textSecondary" uppercase>
            Quitter
          </Text>
        </Pressable>
        <Text variant="mono" style={{ color: tint }} uppercase>
          SOS
        </Text>
      </View>

      {/* Guide visuel + compte */}
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: Spacing.huge }}>
        <View style={{ width: SIZE, height: SIZE, alignItems: 'center', justifyContent: 'center' }}>
          <View
            pointerEvents="none"
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
            <Halo color={tint} size={SIZE + 40} intensity={0.4} breathing={variant === 'circle'} />
          </View>

          {variant === 'circle' ? (
            <Animated.View
              style={[
                {
                  width: SIZE * 0.66,
                  height: SIZE * 0.66,
                  borderRadius: (SIZE * 0.66) / 2,
                  borderWidth: 2,
                  borderColor: tint,
                  backgroundColor: withAlpha(tint, 0.12),
                },
                circleStyle,
              ]}
            />
          ) : (
            <View style={{ width: SIZE, height: SIZE, alignItems: 'center', justifyContent: 'center' }}>
              {/* Carré-guide */}
              <View
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: SIZE,
                  height: SIZE,
                  borderRadius: Radius.sm,
                  borderWidth: 1.5,
                  borderColor: withAlpha(tint, 0.5),
                }}
              />
              {/* Point qui parcourt */}
              <Animated.View
                style={[
                  {
                    position: 'absolute',
                    top: -DOT / 2,
                    left: -DOT / 2,
                    width: DOT,
                    height: DOT,
                    borderRadius: DOT / 2,
                    backgroundColor: tint,
                  },
                  dotStyle,
                ]}
              />
            </View>
          )}
        </View>

        <View style={{ alignItems: 'center', gap: Spacing.md }}>
          <Text variant="mono" style={{ color: tint, fontVariant: ['tabular-nums'] }} uppercase>
            {`${phase.label} · ${count}`}
          </Text>
          <Text variant="bodyLg" color="textSecondary" center>
            {guidance}
          </Text>
        </View>
      </View>

      {/* Contrôles */}
      <View style={{ gap: Spacing.md }}>
        <Button
          variant="secondary"
          title={tempo >= MAX_TEMPO ? 'Au plus lent' : 'Plus lent'}
          fullWidth
          disabled={tempo >= MAX_TEMPO}
          onPress={() => setTempo((t) => Math.min(MAX_TEMPO, t + 0.25))}
        />
        <Button variant="ghost" title="Terminer" fullWidth onPress={onFinish} />
      </View>
    </View>
  );
}
