/**
 * Icon — jeu d'icônes du design system.
 *
 * Standardisé sur **Feather** (traits fins, calmes — raccord avec l'ADN
 * organique/sobre). Wrapper unique pour pouvoir changer de set plus tard sans
 * toucher les écrans.
 */

import Feather from '@expo/vector-icons/Feather';

import type { ThemeColorToken } from '@/theme';
import { useTheme } from '@/theme';

export type IconName = keyof typeof Feather.glyphMap;

export type IconProps = {
  name: IconName;
  size?: number;
  /** Token de couleur du thème (par défaut « text »). */
  color?: ThemeColorToken;
  /** Couleur brute, prioritaire sur `color` (ex. teinte d'état). */
  tint?: string;
};

export function Icon({ name, size = 22, color = 'text', tint }: IconProps) {
  const { colors } = useTheme();
  return <Feather name={name} size={size} color={tint ?? colors[color]} />;
}
