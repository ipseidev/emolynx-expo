/**
 * Options canoniques du rituel + types des réponses.
 *
 * Source UNIQUE des listes (états, respiration, couleurs, lieux, ressources…),
 * partagée entre AVANT et APRÈS pour garantir « mêmes chips » par construction.
 * Les types de réponses vivent ici (domaine), consommés par le store et le payload.
 *
 * Aucune teinte de CHROME en ocre (réservé SOS). Les teintes ci-dessous sont des
 * choix esthétiques proposés à l'utilisateur, pas du chrome.
 */

import type { EmotionId } from '@/theme';

// ─── R · Ressentir (états, avec slider d'intensité) ───────────────────────────
export const RITUAL_STATES: { id: EmotionId; label: string; subtitle: string }[] = [
  { id: 'stresse', label: 'Stressé', subtitle: 'débordé, sous pression' },
  { id: 'fatigue', label: 'Fatigué', subtitle: 'vidé, peu d’énergie' },
  { id: 'agite', label: 'Agité', subtitle: 'tendu, difficile à poser' },
  { id: 'triste', label: 'Triste', subtitle: 'le cœur lourd' },
  { id: 'anxieux', label: 'Anxieux', subtitle: 'inquiet, sur le qui-vive' },
];

// ─── I · Inspirer ─────────────────────────────────────────────────────────────
export type BreathBefore = 'rapide' | 'superficielle' | 'bloquee' | 'normale' | 'calme' | 'profonde';
export const BREATH_BEFORE: { id: BreathBefore; label: string }[] = [
  { id: 'rapide', label: 'Rapide' },
  { id: 'superficielle', label: 'Superficielle' },
  { id: 'bloquee', label: 'Bloquée' },
  { id: 'normale', label: 'Normale' },
  { id: 'calme', label: 'Calme' },
  { id: 'profonde', label: 'Profonde' },
];

export type BreathAfter = 'plus-lente' | 'plus-profonde' | 'plus-reguliere' | 'inchangee';
export const BREATH_AFTER: { id: BreathAfter; label: string }[] = [
  { id: 'plus-lente', label: 'Plus lente' },
  { id: 'plus-profonde', label: 'Plus profonde' },
  { id: 'plus-reguliere', label: 'Plus régulière' },
  { id: 'inchangee', label: 'Inchangée' },
];

// ─── T · Transposer (avant: couleurs + lieux / après: ce qui a été perçu) ─────
// Teintes DOUCES (pastels désaturés) — apaisantes, jamais fluo. Une couleur
// libre peut être choisie via « Personnaliser » (le store garde alors le hex).
export const RITUAL_COLORS: { id: string; hex: string; label: string }[] = [
  { id: 'bleu', hex: '#9FBBD8', label: 'Bleu doux' },
  { id: 'eau', hex: '#A4C8BE', label: 'Vert d’eau' },
  { id: 'vert', hex: '#B2C9A4', label: 'Vert tendre' },
  { id: 'lavande', hex: '#C3B5DC', label: 'Lavande' },
  { id: 'mauve', hex: '#C7B0CE', label: 'Mauve' },
  { id: 'rose', hex: '#DBC0C5', label: 'Rose poudré' },
  { id: 'sable', hex: '#DAC9AB', label: 'Sable' },
  { id: 'brume', hex: '#B6C2CB', label: 'Brume' },
];

export type PlaceId = 'foret' | 'mer' | 'chambre' | 'montagne' | 'lumiere';
export const RITUAL_PLACES: { id: PlaceId; label: string }[] = [
  { id: 'foret', label: 'Forêt' },
  { id: 'mer', label: 'Mer' },
  { id: 'chambre', label: 'Chambre' },
  { id: 'montagne', label: 'Montagne' },
  { id: 'lumiere', label: 'Lumière' },
];

export type SeenAfter = 'couleur' | 'lieu' | 'sensation';
export const SEEN_AFTER: { id: SeenAfter; label: string }[] = [
  { id: 'couleur', label: 'Une couleur' },
  { id: 'lieu', label: 'Un lieu' },
  { id: 'sensation', label: 'Une sensation corporelle' },
];

// ─── U · Unifier (ressource, sélection MULTIPLE) ──────────────────────────────
export const RITUAL_RESOURCES: { id: string; label: string }[] = [
  { id: 'calme', label: 'Calme' },
  { id: 'confiance', label: 'Confiance' },
  { id: 'patience', label: 'Patience' },
  { id: 'courage', label: 'Courage' },
  { id: 'lacher-prise', label: 'Lâcher prise' },
  { id: 'confiance-corporelle', label: 'Confiance corporelle' },
];

// ─── A · Ancrer / L · Laisser — exemples affichés (aucune saisie) ─────────────
export const ANCHOR_GESTURES = ['main sur le cœur', 'deux doigts joints', 'paume sur le ventre'];
export const ANCHOR_WORDS = ['force', 'paix', 'sérénité', 'ici'];
export const GRATITUDE_EXAMPLES = ['un moment partagé', 'une tâche bouclée', 'un rayon de soleil'];
export const INTENTION_EXAMPLES = [
  'ne pas tout porter aujourd’hui',
  'parler avec plus de douceur',
  'ralentir un peu',
  'me donner le droit de souffler',
];

// ─── Types des réponses (domaine partagé store / payload) ─────────────────────
export type RitualBefore = {
  /** états cochés -> intensité 0-10. La clé EXISTE ssi sélectionné (pilote le slider). */
  states: Partial<Record<EmotionId, number>>;
  /** « Autre » état coché -> FLAG SEUL (jamais le texte). */
  stateOtherFlag: boolean;
  breath: BreathBefore[];
  /** Couleur choisie : id d'un preset OU un hex « #RRGGBB » (couleur personnalisée). */
  colorId: string | null;
  placeId: PlaceId | null;
  placeOtherFlag: boolean;
  /** ressources renforcées (SÉLECTION MULTIPLE — ids). */
  resource: string[];
  resourceOtherFlag: boolean;
};

export type RitualAfter = {
  /** MÊMES clés que before.states uniquement. */
  states: Partial<Record<EmotionId, number>>;
  breath: BreathAfter | null;
  seen: SeenAfter[];
  /** ressources ressenties (SÉLECTION MULTIPLE — ids). */
  resource: string[];
  resourceOtherFlag: boolean;
};

export const DEFAULT_INTENSITY = 5;
