/**
 * EMOLYNX — Point d'entrée du design system.
 *
 * Tout le code applicatif importe les tokens et le thème depuis `@/theme`.
 * Ne jamais importer la palette brute (`@/theme/palette`) dans un composant :
 * passer par les tokens sémantiques (`useTheme().colors`).
 */

export { Palette, EmotionColors, EmotionId } from '@/theme/palette';
export { Colors } from '@/theme/colors';
export type {
  ThemeColors,
  ColorSchemeName,
  ThemeColorToken,
  ThemePreference,
} from '@/theme/colors';
export { FontFamily, Typography, fontAssets } from '@/theme/typography';
export type { TextVariant } from '@/theme/typography';
export { Spacing, Radius, Layout } from '@/theme/spacing';
export type { SpacingToken, RadiusToken } from '@/theme/spacing';
export { Motion, Duration, Ease } from '@/theme/motion';
export { ThemeScope, useTheme, useColors } from '@/theme/theme-context';
export type { ResolvedTheme } from '@/theme/theme-context';
