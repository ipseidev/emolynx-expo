/**
 * EMOLYNX — Accès au thème.
 *
 * `useTheme()` résout le mode courant à partir de la préférence persistée
 * (settings-store) et du scheme système. Le mode sombre est la référence : en
 * l'absence de préférence système connue, on retombe sur sombre (§4.1).
 *
 * Aucun provider n'est requis à la racine. `<ThemeScope scheme="dark">` permet
 * de FORCER un mode sur un sous-arbre (ex. lecteur audio / SOS immersifs,
 * toujours sombres quel que soit le réglage global).
 */

import { createContext, use, type ReactNode } from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';

import {
  Colors,
  type ColorSchemeName,
  type ThemeColors,
  type ThemePreference,
} from '@/theme/colors';
import { useSettingsStore } from '@/stores/settings-store';

export type ResolvedTheme = {
  /** Tokens de couleur du mode courant. */
  colors: ThemeColors;
  /** Mode effectivement appliqué. */
  scheme: ColorSchemeName;
  isDark: boolean;
  /** Préférence brute (ignorée si un ThemeScope force un mode). */
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
};

/** Mode forcé pour un sous-arbre (null = suit la préférence globale). */
const ThemeScopeContext = createContext<ColorSchemeName | null>(null);

export function ThemeScope({
  scheme,
  children,
}: {
  scheme: ColorSchemeName;
  children: ReactNode;
}) {
  return <ThemeScopeContext value={scheme}>{children}</ThemeScopeContext>;
}

function resolveScheme(
  preference: ThemePreference,
  system: ReturnType<typeof useSystemColorScheme>,
): ColorSchemeName {
  if (preference !== 'system') return preference;
  // dark = référence : tout ce qui n'est pas explicitement clair tombe en sombre.
  return system === 'light' ? 'light' : 'dark';
}

export function useTheme(): ResolvedTheme {
  const override = use(ThemeScopeContext);
  const system = useSystemColorScheme();
  const preference = useSettingsStore((s) => s.themePreference);
  const setPreference = useSettingsStore((s) => s.setThemePreference);

  const scheme = override ?? resolveScheme(preference, system);

  return {
    colors: Colors[scheme],
    scheme,
    isDark: scheme === 'dark',
    preference,
    setPreference,
  };
}

/** Raccourci quand seule la palette du mode courant est nécessaire. */
export function useColors(): ThemeColors {
  return useTheme().colors;
}
