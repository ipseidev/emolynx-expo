/**
 * Halo — radial-gradient lumineux diffus qui s'estompe à opacité 0.
 *
 * Signature visuelle d'EMOLYNX (PROJECT_SPEC §4.2/§4.4). JAMAIS de forme pleine
 * à contour net. Peut « respirer » (pulsation lente ~6s) sur le lecteur / le SOS.
 *
 * Rendu via le gradient CSS natif (`experimental_backgroundImage`), sans
 * dépendance native. Non interactif (`pointerEvents="none"`).
 */

import { useEffect } from 'react';
import { type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { withAlpha } from '@/theme/color-utils';
import { Duration, Ease } from '@/theme/motion';
import { useTheme } from '@/theme/theme-context';

export type HaloProps = {
  /** Teinte du halo (hex). Par défaut, le halo d'ambiance du thème. */
  color?: string;
  /** Diamètre en points. */
  size?: number;
  /** Opacité au centre (0–1). S'estompe ensuite jusqu'à 0. */
  intensity?: number;
  /** Active la pulsation « souffle » lente. */
  breathing?: boolean;
  /** Amplitude de la pulsation (facteur d'échelle max). */
  breathScale?: number;
  style?: StyleProp<ViewStyle>;
};

export function Halo({
  color,
  size = 320,
  intensity = 0.5,
  breathing = false,
  breathScale = 1.12,
  style,
}: HaloProps) {
  const { colors } = useTheme();
  const tint = color ?? colors.ambientHalo;
  const scale = useSharedValue(1);

  useEffect(() => {
    if (!breathing) {
      scale.value = 1;
      return;
    }
    scale.value = withRepeat(
      withTiming(breathScale, { duration: Duration.breath, easing: Ease.breath }),
      -1,
      true,
    );
    return () => cancelAnimation(scale);
  }, [breathing, breathScale, scale]);

  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const backgroundImage = `radial-gradient(circle at center, ${withAlpha(tint, intensity)} 0%, ${withAlpha(
    tint,
    intensity * 0.45,
  )} 32%, ${withAlpha(tint, 0)} 70%)`;

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          experimental_backgroundImage: backgroundImage,
        },
        animatedStyle,
        style,
      ]}
    />
  );
}
