/**
 * Texte du design system.
 *
 * Applique un preset de `Typography` et une couleur de token. `Keyword` rend un
 * mot-clé en *italique ocre* (Spectral) en ligne dans n'importe quel texte —
 * usage strictement éditorial (PROJECT_SPEC §4.3).
 */

import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import type { ThemeColorToken } from '@/theme/colors';
import { useTheme } from '@/theme/theme-context';
import { FontFamily, Typography, type TextVariant } from '@/theme/typography';

export type TextProps = RNTextProps & {
  variant?: TextVariant;
  color?: ThemeColorToken;
  center?: boolean;
  uppercase?: boolean;
};

export function Text({
  variant = 'body',
  color = 'text',
  center,
  uppercase,
  style,
  ...rest
}: TextProps) {
  const { colors } = useTheme();
  return (
    <RNText
      style={[
        Typography[variant],
        { color: colors[color] },
        center && { textAlign: 'center' },
        uppercase && { textTransform: 'uppercase' },
        style,
      ]}
      {...rest}
    />
  );
}

/** Mot-clé éditorial : Spectral italique, teinte ocre. À imbriquer dans un `Text`. */
export function Keyword({ style, ...rest }: RNTextProps) {
  const { colors } = useTheme();
  return <RNText style={[{ fontFamily: FontFamily.serifItalic, color: colors.keyword }, style]} {...rest} />;
}
