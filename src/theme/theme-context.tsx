/**
 * EMOLYNX — Provider de thème.
 *
 * Le mode suit le système par défaut, et est surchargeable (« system » /
 * « light » / « dark ») — réglage exposé plus tard dans le profil
 * (PROJECT_SPEC §4.1). Le mode sombre est la référence : en l'absence de
 * préférence système connue, on retombe sur sombre.
 *
 * Persistance : non câblée ici (en mémoire). Elle sera branchée sur la couche
 * de stockage local quand celle-ci existera — voir setter `setPreference`.
 */

import { createContext, use, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';

import { Colors, type ColorSchemeName, type ThemeColors } from '@/theme/colors';

export type ThemePreference = 'system' | 'light' | 'dark';

export type ThemeContextValue = {
  /** Préférence brute choisie par l'utilisateur. */
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
  /** Mode effectivement appliqué après résolution de « system ». */
  scheme: ColorSchemeName;
  /** Tokens de couleur du mode courant. */
  colors: ThemeColors;
  isDark: boolean;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function resolveScheme(
  preference: ThemePreference,
  system: ReturnType<typeof useSystemColorScheme>,
): ColorSchemeName {
  if (preference !== 'system') return preference;
  // dark = référence : tout ce qui n'est pas explicitement clair tombe en sombre.
  return system === 'light' ? 'light' : 'dark';
}

export function ThemeProvider({
  children,
  initialPreference = 'system',
}: {
  children: ReactNode;
  initialPreference?: ThemePreference;
}) {
  const system = useSystemColorScheme();
  const [preference, setPreference] = useState<ThemePreference>(initialPreference);

  const value = useMemo<ThemeContextValue>(() => {
    const scheme = resolveScheme(preference, system);
    return {
      preference,
      setPreference,
      scheme,
      colors: Colors[scheme],
      isDark: scheme === 'dark',
    };
  }, [preference, system]);

  return <ThemeContext value={value}>{children}</ThemeContext>;
}

export function useTheme(): ThemeContextValue {
  const value = use(ThemeContext);
  if (!value) {
    throw new Error('useTheme doit être utilisé à l’intérieur de <ThemeProvider>.');
  }
  return value;
}

/** Raccourci quand seule la palette du mode courant est nécessaire. */
export function useColors(): ThemeColors {
  return useTheme().colors;
}
