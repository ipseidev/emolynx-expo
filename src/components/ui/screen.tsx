/**
 * Screen — conteneur d'écran de base.
 *
 * Fond plein bord à bord + halo d'ambiance optionnel derrière le contenu, et
 * contenu inséré dans les zones sûres. `scroll` rend une ScrollView.
 */

import { type ReactNode } from 'react';
import { ScrollView, type StyleProp, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Halo } from '@/components/ui/halo';
import { Layout, Spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/theme-context';

export type ScreenProps = {
  children: ReactNode;
  /** Rend le contenu dans une ScrollView. */
  scroll?: boolean;
  /** Marges internes standard (horizontales + verticales). */
  padded?: boolean;
  /** Halo d'ambiance en haut de l'écran. */
  halo?: boolean;
  /** Teinte du halo d'ambiance (hex). */
  haloColor?: string;
  /** Centre le contenu verticalement. */
  center?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
};

export function Screen({
  children,
  scroll = false,
  padded = true,
  halo = true,
  haloColor,
  center = false,
  contentStyle,
  style,
}: ScreenProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  const padding: ViewStyle = {
    paddingTop: insets.top + (padded ? Spacing.lg : 0),
    paddingBottom: insets.bottom + (padded ? Spacing.lg : 0),
    paddingHorizontal: padded ? Layout.screenPadding : 0,
  };

  const frame: ViewStyle = {
    gap: Spacing.lg,
    width: '100%',
    maxWidth: Layout.maxContentWidth,
    alignSelf: 'center',
  };

  return (
    <View style={[{ flex: 1, backgroundColor: colors.background }, style]}>
      {halo ? (
        <View pointerEvents="none" style={{ position: 'absolute', top: -150, left: 0, right: 0, alignItems: 'center' }}>
          <Halo color={haloColor} size={460} intensity={0.16} />
        </View>
      ) : null}

      {scroll ? (
        <ScrollView
          style={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            frame,
            { flexGrow: 1 },
            padding,
            center && { justifyContent: 'center' },
            contentStyle,
          ]}>
          {children}
        </ScrollView>
      ) : (
        <View style={[frame, { flex: 1 }, padding, center && { justifyContent: 'center' }, contentStyle]}>
          {children}
        </View>
      )}
    </View>
  );
}
