/**
 * Construction du payload structuré ANONYME d'une séance.
 *
 * POINT UNIQUE de passage store -> donnée enregistrée/transmise. Garde-fou §8.1 :
 * AUCUN texte libre n'entre ici — les champs « Autre » deviennent des flags
 * booléens, jamais la chaîne saisie (qui n'existe de toute façon nulle part dans
 * le store, cf. OtherField). Testé (§12).
 */

import type { EmotionId } from '@/theme';

import type { BreathAfter, BreathBefore, PlaceId, RitualAfter, RitualBefore, SeenAfter } from '@/lib/ritual-options';

export type RitualStatePoint = { id: EmotionId; before: number; after?: number };

export type RitualPayload = {
  states: RitualStatePoint[];
  breathBefore: BreathBefore[];
  breathAfter: BreathAfter | null;
  colorId: string | null;
  placeId: PlaceId | null;
  resourceBefore: string[];
  resourceAfter: string[];
  seenAfter: SeenAfter[];
  /** Drapeaux « Autre » — booléens uniquement, JAMAIS de texte. */
  flags: { stateOther: boolean; placeOther: boolean; resourceOther: boolean };
};

export function buildRitualPayload(before: RitualBefore, after: RitualAfter): RitualPayload {
  const states: RitualStatePoint[] = (Object.keys(before.states) as EmotionId[]).map((id) => ({
    id,
    before: before.states[id] as number,
    after: after.states[id],
  }));

  return {
    states,
    breathBefore: [...before.breath],
    breathAfter: after.breath,
    colorId: before.colorId,
    placeId: before.placeId,
    resourceBefore: [...before.resource],
    resourceAfter: [...after.resource],
    seenAfter: [...after.seen],
    flags: {
      stateOther: before.stateOtherFlag,
      placeOther: before.placeOtherFlag,
      resourceOther: before.resourceOtherFlag || after.resourceOtherFlag,
    },
  };
}
