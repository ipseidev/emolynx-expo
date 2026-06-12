/**
 * EMOLYNX — Espacement, rayons et constantes de mise en page.
 *
 * Échelle sur base 4px. Coins « arrondis généreux » (PROJECT_SPEC §4.5).
 */

export const Spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
  giant: 64,
} as const;

export const Radius = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 22,
  xl: 28,
  xxl: 36,
  /** Capsule / pastille. */
  pill: 999,
} as const;

export const Layout = {
  /** Largeur de contenu max (lecture confortable sur tablette). */
  maxContentWidth: 560,
  /** Marge horizontale standard d'un écran. */
  screenPadding: Spacing.xxl,
  /** Cible tactile minimale (accessibilité). */
  minTouchTarget: 48,
  /** Filet fin. */
  hairline: 1,
  /** Hauteur de la tab bar custom (hors safe area). */
  tabBarHeight: 62,
  /** Hauteur approximative du mini-player (pour empiler SOS flottant / offsets). */
  miniPlayerHeight: 60,
} as const;

export type SpacingToken = keyof typeof Spacing;
export type RadiusToken = keyof typeof Radius;
