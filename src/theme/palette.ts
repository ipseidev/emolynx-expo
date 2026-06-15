/**
 * EMOLYNX — Palette brute.
 *
 * Couleurs d'identité validées (PROJECT_SPEC §4.2). Ne JAMAIS référencer ces
 * valeurs directement dans les composants : passer par les tokens sémantiques
 * de `colors.ts` (qui s'adaptent au mode clair/sombre).
 *
 * Règle forte : l'ocre est RÉSERVÉ au SOS et aux mots-clés en italique.
 */

export const Palette = {
  /** Blanc cassé — fond clair, texte sur fond sombre. */
  blancCasse: '#F5F4EC',
  /** Nuit — fond sombre principal (le mode sombre est la référence). */
  nuit: '#101618',
  /** Encre — surfaces sombres (cartes). */
  encre: '#1E2620',
  /** Sauge — couleur d'identité, boutons en mode clair. */
  sauge: '#5E7049',
  /** Sauge clair — accents lumineux et boutons en mode sombre (désaturé pour un rendu plus doux). */
  saugeClair: '#A8C28A',
  /** Ocre — réservé SOS + mots-clés italiques. */
  ocre: '#B0703C',
} as const;

/**
 * Teintes des états émotionnels (écran R · Ressentir).
 *
 * Chaque état possède une teinte distincte, rendue en **halo lumineux diffus**
 * (radial-gradient qui s'estompe à opacité 0, jamais de forme pleine à contour
 * net — voir composant `Halo`).
 *
 * Repères de la spec : ocre = stressé · bleu = fatigué/triste · teal = agité ·
 * sauge = serein. Les autres teintes sont des choix raisonnés, distincts les
 * uns des autres pour rester lisibles côte à côte.
 */
export const EmotionId = {
  stresse: 'stresse',
  fatigue: 'fatigue',
  agite: 'agite',
  triste: 'triste',
  anxieux: 'anxieux',
  serein: 'serein',
  autre: 'autre',
} as const;

export type EmotionId = (typeof EmotionId)[keyof typeof EmotionId];

export const EmotionColors: Record<EmotionId, string> = {
  stresse: '#B0703C', // ocre (spec)
  fatigue: '#5E83A8', // bleu doux (spec)
  agite: '#3A7B75', // teal adouci (moins lumineux)
  triste: '#586C9E', // indigo — distinct du bleu fatigue
  anxieux: '#8A77AE', // mauve doux
  serein: '#72924D', // sauge adoucie (moins lumineuse)
  autre: '#8A938A', // gris-vert neutre
};
