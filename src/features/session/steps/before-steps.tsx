/**
 * Rituel AVANT — les 6 écrans (R·I·T·U·A·L).
 * Toutes les saisies sont optionnelles. Le texte « Autre » reste local (OtherField).
 */

import { useState } from 'react';
import { Pressable, View } from 'react-native';
import Animated, { FadeIn, FadeOut, LinearTransition } from 'react-native-reanimated';

import { Chip, ColorWheel, Halo, IntensitySlider, StatePastille, Text } from '@/components/ui';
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
import { Duration, EmotionColors, FontFamily, Radius, Spacing, useTheme } from '@/theme';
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
  const { colors } = useTheme();
  const colorId = useRitualStore((s) => s.before.colorId);
  const placeId = useRitualStore((s) => s.before.placeId);
  const placeOther = useRitualStore((s) => s.before.placeOtherFlag);
  const setColor = useRitualStore((s) => s.setColor);
  const setPlace = useRitualStore((s) => s.setPlace);
  const setOtherFlag = useRitualStore((s) => s.setOtherFlag);

  // Couleur personnalisée = colorId est un hex (« #RRGGBB »), pas un id de preset.
  const isCustom = !!colorId && colorId.startsWith('#');
  const [showCustom, setShowCustom] = useState(isCustom);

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

        {/* Option secondaire « Personnaliser » — disque chromatique pour qui veut sa couleur. */}
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded: showCustom, selected: isCustom }}
          accessibilityLabel="Personnaliser ma couleur"
          onPress={() => setShowCustom((v) => !v)}
          hitSlop={8}
          style={({ pressed }) => [
            { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, alignSelf: 'flex-start', paddingVertical: Spacing.xs },
            pressed && { opacity: 0.7 },
          ]}>
          <View
            style={{
              width: 16,
              height: 16,
              borderRadius: 8,
              backgroundColor: isCustom ? (colorId as string) : 'transparent',
              borderWidth: 1.5,
              borderColor: isCustom ? withAlpha(colorId as string, 0.9) : colors.borderStrong,
            }}
          />
          <Text variant="label" color={isCustom ? 'text' : 'textSecondary'}>
            {isCustom ? 'Couleur personnalisée' : 'Personnaliser'}
          </Text>
        </Pressable>

        {showCustom ? (
          <Animated.View
            entering={FadeIn.duration(Duration.fast)}
            exiting={FadeOut.duration(Duration.instant)}
            style={{ paddingVertical: Spacing.sm }}>
            <ColorWheel value={isCustom ? colorId : null} onChange={setColor} />
          </Animated.View>
        ) : null}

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

// ─── U · Unifier (sélection MULTIPLE) ─────────────────────────────────────────
export function UnifierBefore({ direction, onNext }: StepScreenProps) {
  const resource = useRitualStore((s) => s.before.resource);
  const resourceOther = useRitualStore((s) => s.before.resourceOtherFlag);
  const toggleResource = useRitualStore((s) => s.toggleResource);
  const setOtherFlag = useRitualStore((s) => s.setOtherFlag);
  const [showOther, setShowOther] = useState(resourceOther);

  return (
    <RitualStep
      title="Quelle(s) ressource(s) veux-tu renforcer aujourd’hui ?"
      subtitle="Une ou plusieurs — on a souvent besoin de plusieurs choses."
      ctaLabel="Continuer"
      onCta={onNext}
      direction={direction}>
      <View style={{ gap: Spacing.lg }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm }}>
          {RITUAL_RESOURCES.map((r) => (
            <Chip
              key={r.id}
              label={r.label}
              selected={resource.includes(r.id)}
              onPress={() => toggleResource(r.id)}
            />
          ))}
          <Chip
            label="Autre"
            selected={showOther}
            onPress={() => {
              const next = !showOther;
              setShowOther(next);
              if (!next) setOtherFlag('resource', false);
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
/**
 * Exemples NON sélectionnables : pas de bulle (qui inviterait à cliquer), juste
 * du texte en ocre italique (Spectral). Partagé avec le rituel APRÈS.
 */
export function ExampleHint({ items }: { items: string[] }) {
  return (
    <Text variant="bodyLg" color="keyword" style={{ fontFamily: FontFamily.serifItalic }}>
      {items.join(', ')}
    </Text>
  );
}

export function AncrerBefore({ direction, onNext }: StepScreenProps) {
  return (
    <RitualStep
      title="Choisis un geste et/ou un mot que tu utiliseras pendant l’audio."
      subtitle="Rien à saisir — le travail est mental."
      ctaLabel="Continuer"
      onCta={onNext}
      direction={direction}>
      <View style={{ gap: Spacing.xl }}>
        <View style={{ gap: Spacing.sm }}>
          <Text variant="mono" color="textMuted" uppercase>
            Un geste
          </Text>
          <ExampleHint items={ANCHOR_GESTURES} />
        </View>
        <View style={{ gap: Spacing.sm }}>
          <Text variant="mono" color="textMuted" uppercase>
            Un mot
          </Text>
          <ExampleHint items={ANCHOR_WORDS} />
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
      subtitle="Garde-la en tête, simplement."
      ctaLabel="Commencer l’audio"
      onCta={onNext}
      direction={direction}>
      <View style={{ gap: Spacing.sm }}>
        <Text variant="mono" color="textMuted" uppercase>
          Quelques exemples
        </Text>
        <ExampleHint items={GRATITUDE_EXAMPLES} />
      </View>
    </RitualStep>
  );
}
