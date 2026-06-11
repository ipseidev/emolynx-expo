/**
 * EMOLYNX — Typographie (PROJECT_SPEC §4.3).
 *
 * - **Spectral** (serif) → titres ; mots-clés en *italique ocre*.
 * - **Hanken Grotesk** → texte courant.
 * - **IBM Plex Mono** → micro-repères (« RITUEL · AVANT · 1/6 »).
 *
 * `fontAssets` est passé à `useFonts()` dans le root layout. Les clés de
 * `FontFamily` doivent correspondre EXACTEMENT aux clés de `fontAssets`.
 */

import type { TextStyle } from 'react-native';

// Imports par sous-chemin : seuls les poids effectivement utilisés sont
// embarqués (l'import « barrel » tirerait toutes les variantes, ~45 fichiers).
import { HankenGrotesk_400Regular } from '@expo-google-fonts/hanken-grotesk/400Regular';
import { HankenGrotesk_500Medium } from '@expo-google-fonts/hanken-grotesk/500Medium';
import { HankenGrotesk_600SemiBold } from '@expo-google-fonts/hanken-grotesk/600SemiBold';
import { HankenGrotesk_700Bold } from '@expo-google-fonts/hanken-grotesk/700Bold';
import { IBMPlexMono_400Regular } from '@expo-google-fonts/ibm-plex-mono/400Regular';
import { IBMPlexMono_500Medium } from '@expo-google-fonts/ibm-plex-mono/500Medium';
import { Spectral_400Regular } from '@expo-google-fonts/spectral/400Regular';
import { Spectral_400Regular_Italic } from '@expo-google-fonts/spectral/400Regular_Italic';
import { Spectral_500Medium } from '@expo-google-fonts/spectral/500Medium';
import { Spectral_600SemiBold } from '@expo-google-fonts/spectral/600SemiBold';
import { Spectral_600SemiBold_Italic } from '@expo-google-fonts/spectral/600SemiBold_Italic';

/** Noms de familles utilisables dans `fontFamily`. */
export const FontFamily = {
  // Spectral (serif) — titres & mots-clés italiques
  serif: 'Spectral-Regular',
  serifMedium: 'Spectral-Medium',
  serifSemibold: 'Spectral-Semibold',
  serifItalic: 'Spectral-Italic',
  serifSemiboldItalic: 'Spectral-SemiboldItalic',
  // Hanken Grotesk — texte courant
  body: 'Hanken-Regular',
  bodyMedium: 'Hanken-Medium',
  bodySemibold: 'Hanken-Semibold',
  bodyBold: 'Hanken-Bold',
  // IBM Plex Mono — micro-repères
  mono: 'IBMPlexMono-Regular',
  monoMedium: 'IBMPlexMono-Medium',
} as const;

/** Map remise à `useFonts()` pour le chargement. */
export const fontAssets = {
  [FontFamily.serif]: Spectral_400Regular,
  [FontFamily.serifMedium]: Spectral_500Medium,
  [FontFamily.serifSemibold]: Spectral_600SemiBold,
  [FontFamily.serifItalic]: Spectral_400Regular_Italic,
  [FontFamily.serifSemiboldItalic]: Spectral_600SemiBold_Italic,
  [FontFamily.body]: HankenGrotesk_400Regular,
  [FontFamily.bodyMedium]: HankenGrotesk_500Medium,
  [FontFamily.bodySemibold]: HankenGrotesk_600SemiBold,
  [FontFamily.bodyBold]: HankenGrotesk_700Bold,
  [FontFamily.mono]: IBMPlexMono_400Regular,
  [FontFamily.monoMedium]: IBMPlexMono_500Medium,
};

/**
 * Presets de styles texte. La couleur n'est PAS incluse : elle est appliquée
 * par le composant `Text` à partir des tokens de thème.
 *
 * Note RN : avec une `fontFamily` custom, le poids et l'italique sont portés
 * par le fichier de police lui-même — on ne met donc pas `fontWeight` /
 * `fontStyle` ici (sans effet, voire incohérent selon la plateforme).
 */
export type TextVariant =
  | 'display'
  | 'title'
  | 'heading'
  | 'bodyLg'
  | 'body'
  | 'bodySm'
  | 'label'
  | 'quote'
  | 'mono'
  | 'monoSm';

export const Typography: Record<TextVariant, TextStyle> = {
  /** Grand titre d'accueil / écran (Spectral). */
  display: { fontFamily: FontFamily.serifSemibold, fontSize: 38, lineHeight: 46 },
  /** Titre d'écran / de section (Spectral). */
  title: { fontFamily: FontFamily.serifSemibold, fontSize: 28, lineHeight: 36 },
  /** Sous-titre / titre de carte (Spectral medium). */
  heading: { fontFamily: FontFamily.serifMedium, fontSize: 21, lineHeight: 29 },
  /** Texte courant accentué (Hanken). */
  bodyLg: { fontFamily: FontFamily.body, fontSize: 18, lineHeight: 28 },
  /** Texte courant (Hanken). */
  body: { fontFamily: FontFamily.body, fontSize: 16, lineHeight: 25 },
  /** Texte courant secondaire (Hanken). */
  bodySm: { fontFamily: FontFamily.body, fontSize: 14, lineHeight: 21 },
  /** Libellé de bouton / champ (Hanken medium). */
  label: { fontFamily: FontFamily.bodyMedium, fontSize: 15, lineHeight: 20 },
  /** Citation / phrase éditoriale douce (Spectral italique). */
  quote: { fontFamily: FontFamily.serifItalic, fontSize: 18, lineHeight: 28 },
  /** Micro-repère (« RITUEL · AVANT · 1/6 ») — à mettre en MAJUSCULES. */
  mono: { fontFamily: FontFamily.monoMedium, fontSize: 12, lineHeight: 16, letterSpacing: 1.4 },
  /** Micro-repère plus petit. */
  monoSm: { fontFamily: FontFamily.mono, fontSize: 10, lineHeight: 14, letterSpacing: 1.2 },
};
