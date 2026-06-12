/**
 * StepTool — guidage par étapes (G2) : 5-4-3-2-1 (ancrage) et décharge
 * corporelle. Auto-rythmé par l'utilisateur (« Suivant »), aucun chrono imposé.
 */

import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Halo, Icon, ProgressDots, Text } from '@/components/ui';
import { Layout, Spacing, useTheme } from '@/theme';

export type StepToolStep = { kicker: string; title: string; body: string };

export type StepToolProps = {
  steps: StepToolStep[];
  onQuit: () => void;
  onFinish: () => void;
};

export function StepTool({ steps, onQuit, onFinish }: StepToolProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const tint = colors.sos;

  const [index, setIndex] = useState(0);
  const step = steps[index];
  const last = index === steps.length - 1;
  const badge = step.kicker.split(' · ')[0];

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: insets.top + Spacing.sm,
        paddingBottom: insets.bottom + Spacing.xl,
        paddingHorizontal: Layout.screenPadding,
      }}>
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

      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: Spacing.xl }}>
        <View style={{ width: 160, height: 160, alignItems: 'center', justifyContent: 'center' }}>
          <Halo color={tint} size={200} intensity={0.5} breathing style={{ position: 'absolute', top: -20, left: -20 }} />
          <Text variant="display" style={{ color: tint }}>
            {badge}
          </Text>
        </View>

        <View style={{ alignItems: 'center', gap: Spacing.sm }}>
          <Text variant="mono" style={{ color: tint }} uppercase>
            {step.kicker}
          </Text>
          <Text variant="title" center>
            {step.title}
          </Text>
          <Text variant="bodyLg" color="textSecondary" center>
            {step.body}
          </Text>
        </View>

        <ProgressDots count={steps.length} activeIndex={index} color={tint} />
      </View>

      <View style={{ gap: Spacing.md }}>
        <Button
          title={last ? 'Terminer' : 'Suivant'}
          size="lg"
          fullWidth
          onPress={last ? onFinish : () => setIndex((i) => Math.min(steps.length - 1, i + 1))}
        />
        {index > 0 ? (
          <Button variant="ghost" title="Précédent" fullWidth onPress={() => setIndex((i) => Math.max(0, i - 1))} />
        ) : null}
      </View>
    </View>
  );
}
