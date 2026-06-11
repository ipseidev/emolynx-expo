/**
 * Card — surface aux coins arrondis généreux, halo organique discret en fond
 * (PROJECT_SPEC §4.5). Le ton `sos` ajoute le contour ocre réservé.
 */

import { type ReactNode } from 'react';
import { type StyleProp, View, type ViewStyle } from 'react-native';

import { Halo } from '@/components/ui/halo';
import { Layout, Radius, Spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/theme-context';

export type CardProps = {
  children: ReactNode;
  tone?: 'default' | 'sos';
  /** Marge interne (true = padding standard). */
  padded?: boolean;
  /** Halo organique discret en fond. */
  halo?: boolean;
  /** Teinte du halo (hex). */
  haloColor?: string;
  style?: StyleProp<ViewStyle>;
};

export function Card({
  children,
  tone = 'default',
  padded = true,
  halo = true,
  haloColor,
  style,
}: CardProps) {
  const { colors } = useTheme();
  const isSos = tone === 'sos';

  return (
    <View
      style={[
        {
          borderRadius: Radius.lg,
          borderCurve: 'continuous',
          overflow: 'hidden',
          backgroundColor: isSos ? colors.sosSurface : colors.surface,
          borderWidth: isSos ? 1.5 : Layout.hairline,
          borderColor: isSos ? colors.sos : colors.border,
        },
        style,
      ]}>
      {halo ? (
        <Halo
          color={haloColor ?? (isSos ? colors.sos : colors.ambientHalo)}
          size={240}
          intensity={isSos ? 0.14 : 0.1}
          style={{ position: 'absolute', top: -110, right: -70 }}
        />
      ) : null}
      <View style={padded ? { padding: Spacing.xl } : undefined}>{children}</View>
    </View>
  );
}
