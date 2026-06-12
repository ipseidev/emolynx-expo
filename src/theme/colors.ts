/**
 * EMOLYNX — Tokens sémantiques de couleur.
 *
 * Le mode sombre est la RÉFÉRENCE (développé et peaufiné en premier) ; le mode
 * clair garde la même identité (PROJECT_SPEC §4.1). Les composants ne lisent
 * QUE ces tokens via `useTheme()`, jamais la palette brute.
 */

import { Palette } from '@/theme/palette';

export type ThemeColors = {
  // — Fonds —
  /** Fond principal de l'app. */
  background: string;
  /** Fond légèrement surélevé (feuilles, en-têtes flottants). */
  backgroundElevated: string;
  /** Surface des cartes. */
  surface: string;
  /** Remplissage discret (champs, puces non sélectionnées). */
  surfaceMuted: string;
  /** Remplissage d'un élément sélectionné (puce active). */
  surfaceSelected: string;

  // — Texte —
  /** Texte principal. */
  text: string;
  /** Texte secondaire. */
  textSecondary: string;
  /** Texte tertiaire / placeholders. */
  textMuted: string;
  /** Texte/icône posé sur un bouton `accent`. */
  textOnAccent: string;
  /** Texte/icône posé sur une surface `sos`. */
  textOnSos: string;

  // — Identité & action —
  /** Couleur d'action principale (sauge clair en sombre, sauge en clair). */
  accent: string;
  /** Couleur d'identité de marque (sauge), pour traits & détails. */
  identity: string;
  /** Mots-clés en italique (ocre) — usage strictement éditorial. */
  keyword: string;

  // — SOS (ocre réservé) —
  /** Contour / accent des éléments SOS. */
  sos: string;
  /** Remplissage très léger d'une carte SOS. */
  sosSurface: string;

  // — Traits & voiles —
  /** Filet fin (séparateurs, contours discrets). */
  border: string;
  /** Filet plus marqué. */
  borderStrong: string;
  /** Voile assombrissant (scrims de modales / overlays SOS). */
  overlay: string;

  /** Teinte du halo d'ambiance par défaut d'un écran. */
  ambientHalo: string;
};

const dark: ThemeColors = {
  background: Palette.nuit,
  backgroundElevated: '#161D1F',
  surface: Palette.encre,
  surfaceMuted: '#26302A',
  surfaceSelected: '#33402F',

  text: Palette.blancCasse,
  textSecondary: '#AEB6AC',
  textMuted: '#7C857C',
  textOnAccent: Palette.nuit,
  textOnSos: '#F3E3D4',

  accent: Palette.saugeClair,
  identity: Palette.sauge,
  keyword: '#C58A57', // ocre éclairci pour la lisibilité sur fond sombre

  sos: Palette.ocre,
  sosSurface: 'rgba(176, 112, 60, 0.12)',

  border: 'rgba(245, 244, 236, 0.10)',
  borderStrong: 'rgba(245, 244, 236, 0.18)',
  overlay: 'rgba(8, 11, 12, 0.66)',

  ambientHalo: Palette.sauge,
};

const light: ThemeColors = {
  background: Palette.blancCasse,
  backgroundElevated: '#FBFAF3',
  surface: '#FCFBF4',
  surfaceMuted: '#ECEADC',
  surfaceSelected: '#E1E4D1',

  text: Palette.nuit,
  textSecondary: '#56605A',
  textMuted: '#8A938C',
  textOnAccent: Palette.blancCasse,
  textOnSos: Palette.blancCasse,

  accent: Palette.sauge,
  identity: Palette.sauge,
  keyword: '#9A6232', // ocre assombri pour le contraste sur fond crème

  sos: Palette.ocre,
  sosSurface: 'rgba(176, 112, 60, 0.08)',

  border: 'rgba(16, 22, 24, 0.10)',
  borderStrong: 'rgba(16, 22, 24, 0.16)',
  overlay: 'rgba(16, 22, 24, 0.42)',

  ambientHalo: Palette.sauge,
};

export const Colors = { light, dark } as const;

export type ColorSchemeName = keyof typeof Colors;
export type ThemeColorToken = keyof ThemeColors;

/** Préférence de thème de l'utilisateur (« system » suit l'OS). */
export type ThemePreference = 'system' | ColorSchemeName;
