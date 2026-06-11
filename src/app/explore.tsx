/**
 * Démo interactive du pattern « R · Ressentir » (écran temporaire de vitrine).
 *
 * Exerce StatePastille + IntensitySlider : multi-sélection d'états, slider 0–10
 * qui se déplie sous chaque état sélectionné (PROJECT_SPEC §6, écran R).
 * Sera remplacé par le vrai parcours de séance.
 */

import { useState } from 'react';
import { View } from 'react-native';
import Animated, { FadeIn, FadeOut, LinearTransition } from 'react-native-reanimated';

import { Chip, IntensitySlider, Screen, StatePastille, Text } from '@/components/ui';
import { EmotionColors, type EmotionId, Spacing } from '@/theme';

const STATES: { id: EmotionId; label: string; subtitle: string }[] = [
  { id: 'stresse', label: 'Stressé', subtitle: 'débordé, sous pression' },
  { id: 'fatigue', label: 'Fatigué', subtitle: 'vidé, peu d’énergie' },
  { id: 'agite', label: 'Agité', subtitle: 'tendu, difficile à poser' },
  { id: 'triste', label: 'Triste', subtitle: 'le cœur lourd' },
  { id: 'anxieux', label: 'Anxieux', subtitle: 'inquiet, sur le qui-vive' },
];

const RESOURCES = ['Calme', 'Confiance', 'Patience', 'Courage', 'Lâcher prise'];

export default function FeelDemoScreen() {
  const [intensities, setIntensities] = useState<Partial<Record<EmotionId, number>>>({});
  const [resource, setResource] = useState<string | null>(null);

  const toggle = (id: EmotionId) =>
    setIntensities((prev) => {
      const next = { ...prev };
      if (id in next) delete next[id];
      else next[id] = 5;
      return next;
    });

  return (
    <Screen scroll>
      <View style={{ gap: Spacing.sm }}>
        <Text variant="mono" color="textMuted" uppercase>
          Rituel · Avant · 1/6
        </Text>
        <Text variant="title">Comment te sens-tu maintenant ?</Text>
        <Text variant="body" color="textSecondary">
          Démo des composants du rituel. Tout est optionnel.
        </Text>
      </View>

      <View style={{ gap: Spacing.md }}>
        {STATES.map((s) => {
          const selected = s.id in intensities;
          return (
            <Animated.View key={s.id} layout={LinearTransition.duration(360)} style={{ gap: Spacing.sm }}>
              <StatePastille
                id={s.id}
                label={s.label}
                subtitle={s.subtitle}
                selected={selected}
                onPress={() => toggle(s.id)}
              />
              {selected ? (
                <Animated.View
                  entering={FadeIn.duration(280)}
                  exiting={FadeOut.duration(180)}
                  style={{ paddingHorizontal: Spacing.sm, paddingBottom: Spacing.xs }}>
                  <IntensitySlider
                    value={intensities[s.id] ?? 5}
                    color={EmotionColors[s.id]}
                    onChange={(v) => setIntensities((prev) => ({ ...prev, [s.id]: v }))}
                  />
                </Animated.View>
              ) : null}
            </Animated.View>
          );
        })}
      </View>

      <View style={{ gap: Spacing.md, marginTop: Spacing.sm }}>
        <Text variant="mono" color="textMuted" uppercase>
          Rituel · Unifier · 4/6
        </Text>
        <Text variant="heading">Quelle ressource veux-tu renforcer ?</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm }}>
          {RESOURCES.map((r) => (
            <Chip
              key={r}
              label={r}
              selected={resource === r}
              onPress={() => setResource((prev) => (prev === r ? null : r))}
            />
          ))}
        </View>
      </View>

      <View style={{ height: Spacing.giant }} />
    </Screen>
  );
}
