/**
 * Rituel APRÈS — les 6 écrans. Le R rappelle UNIQUEMENT les états cochés à
 * l'avant + un comparatif SOBRE (constat, jamais une récompense : pas de teinte
 * conditionnelle, pas d'animation de delta, pas de célébration).
 */

import { useState } from 'react';
import { View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

import { Chip, Halo, IntensitySlider, Text } from '@/components/ui';
import { OtherField } from '@/features/session/other-field';
import { RitualStep } from '@/features/session/ritual-step';
import { ExampleChips } from '@/features/session/steps/before-steps';
import type { StepScreenProps } from '@/features/session/use-session-flow';
import {
  BREATH_AFTER,
  INTENTION_EXAMPLES,
  RITUAL_RESOURCES,
  RITUAL_STATES,
  SEEN_AFTER,
} from '@/lib/ritual-options';
import { useRitualStore } from '@/stores';
import { Duration, EmotionColors, type EmotionId, Spacing } from '@/theme';

function labelForState(id: EmotionId): string {
  return RITUAL_STATES.find((s) => s.id === id)?.label ?? '';
}

// ─── R · Ressentir (après) ───────────────────────────────────────────────────
export function RessentirAfter({ direction, onNext }: StepScreenProps) {
  const beforeStates = useRitualStore((s) => s.before.states);
  const afterStates = useRitualStore((s) => s.after.states);
  const setAfterIntensity = useRitualStore((s) => s.setAfterIntensity);

  const ids = Object.keys(afterStates) as EmotionId[];

  return (
    <RitualStep
      title="Et maintenant, comment te sens-tu ?"
      subtitle={ids.length > 0 ? undefined : 'Tu n’avais rien sélectionné — c’est très bien aussi.'}
      ctaLabel="Continuer"
      onCta={onNext}
      direction={direction}>
      <View style={{ gap: Spacing.xxl }}>
        {ids.map((id) => (
          <View key={id} style={{ gap: Spacing.md }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.lg }}>
              <View style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                <Halo
                  color={EmotionColors[id]}
                  size={64}
                  intensity={0.7}
                  style={{ position: 'absolute', top: -10, left: -10 }}
                />
                <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: EmotionColors[id] }} />
              </View>
              <Text variant="bodyLg">{labelForState(id)}</Text>
            </View>
            <View style={{ paddingHorizontal: Spacing.sm, gap: Spacing.sm }}>
              <IntensitySlider
                value={afterStates[id] ?? 0}
                color={EmotionColors[id]}
                label={`Intensité — ${labelForState(id)}`}
                onChange={(v) => setAfterIntensity(id, v)}
              />
              <Text variant="mono" color="textMuted" uppercase style={{ fontVariant: ['tabular-nums'] }}>
                {`Avant ${beforeStates[id] ?? 0} → Maintenant ${afterStates[id] ?? 0}`}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </RitualStep>
  );
}

// ─── I · Inspirer (après, sélection unique) ──────────────────────────────────
export function InspirerAfter({ direction, onNext }: StepScreenProps) {
  const breath = useRitualStore((s) => s.after.breath);
  const setBreathAfter = useRitualStore((s) => s.setBreathAfter);

  return (
    <RitualStep title="Ta respiration est :" ctaLabel="Continuer" onCta={onNext} direction={direction}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm }}>
        {BREATH_AFTER.map((b) => (
          <Chip key={b.id} label={b.label} selected={breath === b.id} onPress={() => setBreathAfter(b.id)} />
        ))}
      </View>
    </RitualStep>
  );
}

// ─── T · Transposer (après, multi) ───────────────────────────────────────────
export function TransposerAfter({ direction, onNext }: StepScreenProps) {
  const seen = useRitualStore((s) => s.after.seen);
  const toggleSeen = useRitualStore((s) => s.toggleSeen);

  return (
    <RitualStep
      title="Qu’as-tu vu ou imaginé ?"
      subtitle="Plusieurs réponses possibles."
      ctaLabel="Continuer"
      onCta={onNext}
      direction={direction}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm }}>
        {SEEN_AFTER.map((s) => (
          <Chip key={s.id} label={s.label} selected={seen.includes(s.id)} onPress={() => toggleSeen(s.id)} />
        ))}
      </View>
    </RitualStep>
  );
}

// ─── U · Unifier (après, sélection unique) ───────────────────────────────────
export function UnifierAfter({ direction, onNext }: StepScreenProps) {
  const resource = useRitualStore((s) => s.after.resource);
  const resourceOther = useRitualStore((s) => s.after.resourceOtherFlag);
  const setAfterResource = useRitualStore((s) => s.setAfterResource);
  const setOtherFlag = useRitualStore((s) => s.setOtherFlag);
  const [showOther, setShowOther] = useState(resourceOther);

  return (
    <RitualStep
      title="La ressource que j’ai ressentie pendant l’audio :"
      ctaLabel="Continuer"
      onCta={onNext}
      direction={direction}>
      <View style={{ gap: Spacing.lg }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm }}>
          {RITUAL_RESOURCES.map((r) => (
            <Chip
              key={r.id}
              label={r.label}
              selected={resource === r.id}
              onPress={() => {
                const isSel = resource === r.id;
                setAfterResource(isSel ? null : r.id);
                if (!isSel) {
                  setShowOther(false);
                  setOtherFlag('afterResource', false);
                }
              }}
            />
          ))}
          <Chip
            label="Autre"
            selected={showOther}
            onPress={() => {
              const next = !showOther;
              setShowOther(next);
              if (next) setAfterResource(null);
              else setOtherFlag('afterResource', false);
            }}
          />
        </View>
        {showOther ? (
          <Animated.View entering={FadeIn.duration(Duration.fast)} exiting={FadeOut.duration(Duration.instant)}>
            <OtherField onFlagChange={(has) => setOtherFlag('afterResource', has)} />
          </Animated.View>
        ) : null}
      </View>
    </RitualStep>
  );
}

// ─── A · Ancrer (après, texte seul) ──────────────────────────────────────────
export function AncrerAfter({ direction, onNext }: StepScreenProps) {
  return (
    <RitualStep
      title="Ton ancrage reste avec toi."
      subtitle="Souviens-toi : tu peux activer ton geste et/ou ton mot d’ancrage à tout moment de ta journée, quand le besoin se fait sentir."
      ctaLabel="Continuer"
      onCta={onNext}
      direction={direction}
    />
  );
}

// ─── L · Laisser (après, aucune saisie) ──────────────────────────────────────
export function LaisserAfter({ direction, onNext }: StepScreenProps) {
  return (
    <RitualStep
      title="Pose une intention pour la suite de ta journée."
      subtitle="Rien à saisir — garde-la avec toi. Quelques exemples :"
      ctaLabel="Terminer"
      onCta={onNext}
      direction={direction}>
      <ExampleChips items={INTENTION_EXAMPLES} />
    </RitualStep>
  );
}
