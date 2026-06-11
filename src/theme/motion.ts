/**
 * EMOLYNX — Mouvement (PROJECT_SPEC §4.4).
 *
 * Lent, organique, proche du souffle. Pas de spring rapide, pas de bounce.
 * Les halos « respirent » (pulsation lente ~6s) sur le lecteur et le SOS.
 *
 * Les easings sont des fonctions Reanimated, utilisables dans `withTiming`.
 */

import { Easing } from 'react-native-reanimated';

export const Duration = {
  /** Cycle de respiration des halos (dilatation + retour). */
  breath: 6000,
  /** Transition lente (apparition d'écran, dépliage). */
  slow: 900,
  /** Transition standard. */
  base: 500,
  /** Transition courte (réponse à un tap). */
  fast: 280,
  /** Quasi-immédiat (changement d'état discret). */
  instant: 160,
} as const;

export const Ease = {
  /** Courbe douce symétrique, sans rebond — le défaut organique. */
  organic: Easing.bezier(0.42, 0, 0.2, 1),
  /** Arrivée qui se pose en douceur (entrées). */
  enter: Easing.bezier(0.16, 1, 0.3, 1),
  /** Départ qui accélère (sorties). */
  exit: Easing.bezier(0.4, 0, 1, 1),
  /** Sinusoïdale symétrique — pour les pulsations « souffle ». */
  breath: Easing.inOut(Easing.sin),
} as const;

export const Motion = { duration: Duration, ease: Ease } as const;
