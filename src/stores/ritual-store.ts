/**
 * État du rituel en cours (AVANT + APRÈS) — ÉPHÉMÈRE (jamais persisté).
 *
 * Reset total à l'abandon et à la clôture. Garde-fou structurel : le TEXTE des
 * champs « Autre » n'existe NULLE PART ici (seulement des flags booléens) — le
 * texte reste en useState local du composant OtherField.
 */

import { create } from 'zustand';

import {
  type BreathAfter,
  type BreathBefore,
  DEFAULT_INTENSITY,
  type PlaceId,
  type RitualAfter,
  type RitualBefore,
  type SeenAfter,
} from '@/lib/ritual-options';
import type { EmotionId } from '@/theme';

export type OtherFlagField = 'state' | 'place' | 'resource' | 'afterResource';

function emptyBefore(): RitualBefore {
  return {
    states: {},
    stateOtherFlag: false,
    breath: [],
    colorId: null,
    placeId: null,
    placeOtherFlag: false,
    resource: [],
    resourceOtherFlag: false,
  };
}

function emptyAfter(): RitualAfter {
  return { states: {}, breath: null, seen: [], resource: [], resourceOtherFlag: false };
}

export type RitualStoreState = {
  trackId: string | null;
  before: RitualBefore;
  after: RitualAfter;

  begin: (trackId: string) => void;
  reset: () => void;

  // R · Ressentir
  toggleState: (id: EmotionId) => void;
  setIntensity: (id: EmotionId, value: number) => void;
  // I · Inspirer
  toggleBreath: (value: BreathBefore) => void;
  // T · Transposer
  setColor: (id: string | null) => void;
  setPlace: (id: PlaceId | null) => void;
  // U · Unifier (sélection multiple — toggle d'un id)
  toggleResource: (id: string) => void;
  // « Autre » flags (jamais de texte)
  setOtherFlag: (field: OtherFlagField, value: boolean) => void;

  // APRÈS
  initAfterFromBefore: () => void;
  setAfterIntensity: (id: EmotionId, value: number) => void;
  setBreathAfter: (value: BreathAfter) => void;
  toggleSeen: (value: SeenAfter) => void;
  toggleAfterResource: (id: string) => void;
};

export const useRitualStore = create<RitualStoreState>((set) => ({
  trackId: null,
  before: emptyBefore(),
  after: emptyAfter(),

  begin: (trackId) => set({ trackId, before: emptyBefore(), after: emptyAfter() }),
  reset: () => set({ trackId: null, before: emptyBefore(), after: emptyAfter() }),

  toggleState: (id) =>
    set((s) => {
      const states = { ...s.before.states };
      if (id in states) delete states[id];
      else states[id] = DEFAULT_INTENSITY;
      return { before: { ...s.before, states } };
    }),
  setIntensity: (id, value) =>
    set((s) => (id in s.before.states
      ? { before: { ...s.before, states: { ...s.before.states, [id]: value } } }
      : s)),

  toggleBreath: (value) =>
    set((s) => {
      const has = s.before.breath.includes(value);
      const breath = has ? s.before.breath.filter((b) => b !== value) : [...s.before.breath, value];
      return { before: { ...s.before, breath } };
    }),

  setColor: (id) => set((s) => ({ before: { ...s.before, colorId: id } })),
  setPlace: (id) => set((s) => ({ before: { ...s.before, placeId: id } })),
  toggleResource: (id) =>
    set((s) => {
      const has = s.before.resource.includes(id);
      const resource = has ? s.before.resource.filter((r) => r !== id) : [...s.before.resource, id];
      return { before: { ...s.before, resource } };
    }),

  setOtherFlag: (field, value) =>
    set((s) => {
      switch (field) {
        case 'state':
          return { before: { ...s.before, stateOtherFlag: value } };
        case 'place':
          return { before: { ...s.before, placeOtherFlag: value } };
        case 'resource':
          return { before: { ...s.before, resourceOtherFlag: value } };
        case 'afterResource':
          return { after: { ...s.after, resourceOtherFlag: value } };
      }
    }),

  initAfterFromBefore: () =>
    set((s) => {
      // Clone des SEULES clés cochées à l'avant ; intensité initiale = valeur avant.
      const states: Partial<Record<EmotionId, number>> = {};
      (Object.keys(s.before.states) as EmotionId[]).forEach((id) => {
        states[id] = s.before.states[id];
      });
      return { after: { ...s.after, states } };
    }),
  setAfterIntensity: (id, value) =>
    set((s) => (id in s.after.states
      ? { after: { ...s.after, states: { ...s.after.states, [id]: value } } }
      : s)),
  setBreathAfter: (value) => set((s) => ({ after: { ...s.after, breath: value } })),
  toggleSeen: (value) =>
    set((s) => {
      const has = s.after.seen.includes(value);
      const seen = has ? s.after.seen.filter((v) => v !== value) : [...s.after.seen, value];
      return { after: { ...s.after, seen } };
    }),
  toggleAfterResource: (id) =>
    set((s) => {
      const has = s.after.resource.includes(id);
      const resource = has ? s.after.resource.filter((r) => r !== id) : [...s.after.resource, id];
      return { after: { ...s.after, resource } };
    }),
}));
