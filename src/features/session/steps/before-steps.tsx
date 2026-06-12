/**
 * Rituel AVANT — les 6 écrans (R·I·T·U·A·L).
 * Toutes les saisies sont optionnelles. Le texte « Autre » reste local (OtherField).
 */

import { useState } from 'react';
import { Pressable, View } from 'react-native';
import Animated, { FadeIn, FadeOut, LinearTransition } from 'react-native-reanimated';

import { Chip, Halo, IntensitySlider, StatePastille, Text } from '@/components/ui';
import { OtherField } from '@/features/session/other-field';
import { RitualStep } from '@/features/session/ritual-step';
import type { StepScreenProps } from '@/features/session/use-session-flow';
import {
  ANCHOR_GESTURES,
  ANCHOR_WORDS,
  BREATH_BEFORE,
  DEFAULT_INTENSITY,
  GRATITUDE_EXAMPLES,
  RITUAL_COLORS,
  RITUAL_PLACES,
  RITUAL_RESOURCES,
  RITUAL_STATES,
} from '@/lib/ritual-options';
import { useRitualStore } from '@/stores';
import { Duration, EmotionColors, Radius, Spacing, useTheme } from '@/theme';
import { withAlpha } from '@/theme/color-utils';

const softLayout = LinearTransition.duration(Duration.slow);

// ─── R · Ressentir ────────────────────────────────────────────────────────────
export function RessentirBefore({ direction, onNext }: StepScreenProps) {
  const states = useRitualStore((s) => s.before.states);
  const toggleState = useRitualStore((s) => s.toggleState);
  const setIntensity = useRitualStore((s) => s.setIntensity);
  const setOtherFlag = useRitualStore((s) => s.setOtherFlag);
  const otherFlag = useRitualStore((s) => s.before.stateOtherFlag);
  const [showOther, setShowOther] = useState(otherFlag);

  return (
    <RitualStep
      title="Comment te sens-tu maintenant ?"
      subtitle="Choisis ce qui te parle, autant que tu veux."
      ctaLabel="Continuer"
      onCta={onNext}
      direction={direction}>
      <View style={{ gap: Spacing.md }}>
        {RITUAL_STATES.map((st) => {
          const selected = st.id in states;
          return (
            <Animated.View key={st.id} layout={softLayout} style={{ gap: Spacing.sm }}>
              <StatePastille
                id={st.id}
                label={st.label}
                subtitle={st.subtitle}
                selected={selected}
                onPress={() => toggleState(st.id)}
              />
              {selected ? (
                <Animated.View
                  entering={FadeIn.duration(Duration.fast)}
                  exiting={FadeOut.duration(Duration.instant)}
                  style={{ paddingHorizontal: Spacing.sm, paddingBottom: Spacing.xs }}>
                  <IntensitySlider
                    value={states[st.id] ?? DEFAULT_INTENSITY}
                    color={EmotionColors[st.id]}
                    label={`Intensité — ${st.label}`}
                    onChange={(v) => setIntensity(st.id, v)}
                  />
                </Animated.View>
              ) : null}
            </Animated.View>
          );
        })}

        <Animated.View layout={softLayout} style={{ gap: Spacing.sm }}>
          <StatePastille
            id="autre"
            label="Autre"
            subtitle="dis-le avec tes mots"
            selected={showOther}
            onPress={() => {
              const next = !showOther;
              setShowOther(next);
              if (!next) setOtherFlag('state', false);
            }}
          />
          {showOther ? (
            <Animated.View entering={FadeIn.duration(Duration.fast)} exiting={FadeOut.duration(Duration.instant)}>
              <OtherField onFlagChange={(has) => setOtherFlag('state', has)} />
            </Animated.View>
          ) : null}
        </Animated.View>
      </View>
    </RitualStep>
  );
}

// ─── I · Inspirer ──────────────────────────────────────────────────────────────
export function InspirerBefore({ direction, onNext }: StepScreenProps) {
  const { colors } = useTheme();
  const breath = useRitualStore((s) => s.before.breath);
  const toggleBreath = useRitualStore((s) => s.toggleBreath);

  return (
    <RitualStep
      title="Comment est ta respiration maintenant ?"
      subtitle="Plusieurs réponses possibles."
      ctaLabel="Continuer"
      onCta={onNext}
      direction={direction}>
      <View style={{ alignItems: 'center', paddingVertical: Spacing.sm }}>
        <Halo color={colors.accent} size={120} intensity={0.4} breathing />
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm }}>
        {BREATH_BEFORE.map((b) => (
          <Chip key={b.id} label={b.label} selected={breath.includes(b.id)} onPress={() => toggleBreath(b.id)} />
        ))}
      </View>
    </RitualStep>
  );
}

// ─── T · Transposer ──────────────────────────────────────────────────────────
function ColorPastille({
  hex,
  label,
  selected,
  onPress,
}: {
  hex: string;
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      hitSlop={8}
      onPress={onPress}
      style={({ pressed }) => [
        {
          width: 56,
          height: 56,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: Radius.pill,
          borderWidth: 2,
          borderColor: selected ? withAlpha(hex, 0.9) : 'transparent',
        },
        pressed && { opacity: 0.8 },
      ]}>
      <Halo color={hex} size={60} intensity={0.85} style={{ position: 'absolute', top: -2, left: -2 }} />
      <View style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: hex }} />
    </Pressable>
  );
}

export function TransposerBefore({ direction, onNext }: StepScreenProps) {
  const colorId = useRitualStore((s) => s.before.colorId);
  const placeId = useRitualStore((s) => s.before.placeId);
  const placeOther = useRitualStore((s) => s.before.placeOtherFlag);
  const setColor = useRitualStore((s) => s.setColor);
  const setPlace = useRitualStore((s) => s.setPlace);
  const setOtherFlag = useRitualStore((s) => s.setOtherFlag);

  return (
    <RitualStep
      title="Choisis une couleur ou un lieu qui t’apaise."
      ctaLabel="Continuer"
      onCta={onNext}
      direction={direction}>
      <View style={{ gap: Spacing.lg }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md, justifyContent: 'space-between' }}>
          {RITUAL_COLORS.map((c) => (
            <ColorPastille
              key={c.id}
              hex={c.hex}
              label={c.label}
              selected={colorId === c.id}
              onPress={() => setColor(colorId === c.id ? null : c.id)}
            />
          ))}
        </View>

        <Text variant="mono" color="textMuted" uppercase>
          Un lieu
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm }}>
          {RITUAL_PLACES.map((p) => (
            <Chip
              key={p.id}
              label={p.label}
              selected={placeId === p.id}
              onPress={() => {
                const isSel = placeId === p.id;
                setPlace(isSel ? null : p.id);
                if (!isSel) setOtherFlag('place', false);
              }}
            />
          ))}
          <Chip
            label="Autre"
            selected={placeOther}
            onPress={() => {
              const next = !placeOther;
              setOtherFlag('place', next);
              if (next) setPlace(null);
            }}
          />
        </View>
      </View>
    </RitualStep>
  );
}

// ─── U · Unifier (sélection unique) ──────────────────────────────────────────
export function UnifierBefore({ direction, onNext }: StepScreenProps) {
  const resource = useRitualStore((s) => s.before.resource);
  const resourceOther = useRitualStore((s) => s.before.resourceOtherFlag);
  const setResource = useRitualStore((s) => s.setResource);
  const setOtherFlag = useRitualStore((s) => s.setOtherFlag);
  const [showOther, setShowOther] = useState(resourceOther);

  return (
    <RitualStep
      title="Quelle ressource veux-tu renforcer aujourd’hui ?"
      subtitle="Une seule, celle qui compte aujourd’hui."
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
                setResource(isSel ? null : r.id);
                if (!isSel) {
                  setShowOther(false);
                  setOtherFlag('resource', false);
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
              if (next) setResource(null);
              else setOtherFlag('resource', false);
            }}
          />
        </View>
        {showOther ? (
          <Animated.View entering={FadeIn.duration(Duration.fast)} exiting={FadeOut.duration(Duration.instant)}>
            <OtherField onFlagChange={(has) => setOtherFlag('resource', has)} />
          </Animated.View>
        ) : null}
      </View>
    </RitualStep>
  );
}

// ─── A · Ancrer (aucune saisie) ──────────────────────────────────────────────
export function ExampleChips({ items }: { items: string[] }) {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm }}>
      {items.map((it) => (
        <View
          key={it}
          style={{
            paddingHorizontal: Spacing.lg,
            height: 40,
            borderRadius: Radius.pill,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: colors.surfaceMuted,
          }}>
          <Text variant="bodySm" color="textSecondary">
            {it}
          </Text>
        </View>
      ))}
    </View>
  );
}

export function AncrerBefore({ direction, onNext }: StepScreenProps) {
  return (
    <RitualStep
      title="Choisis un geste et/ou un mot que tu utiliseras pendant l’audio."
      subtitle="Rien à saisir — le travail est mental. Quelques exemples :"
      ctaLabel="Continuer"
      onCta={onNext}
      direction={direction}>
      <View style={{ gap: Spacing.lg }}>
        <View style={{ gap: Spacing.sm }}>
          <Text variant="mono" color="textMuted" uppercase>
            Un geste
          </Text>
          <ExampleChips items={ANCHOR_GESTURES} />
        </View>
        <View style={{ gap: Spacing.sm }}>
          <Text variant="mono" color="textMuted" uppercase>
            Un mot
          </Text>
          <ExampleChips items={ANCHOR_WORDS} />
        </View>
      </View>
    </RitualStep>
  );
}

// ─── L · Laisser (aucune saisie) ─────────────────────────────────────────────
export function LaisserBefore({ direction, onNext }: StepScreenProps) {
  return (
    <RitualStep
      title="Pense à une chose pour laquelle tu as de la gratitude."
      subtitle="Garde-la en tête, simplement. Quelques exemples :"
      ctaLabel="Commencer l’audio"
      onCta={onNext}
      direction={direction}>
      <ExampleChips items={GRATITUDE_EXAMPLES} />
    </RitualStep>
  );
}
