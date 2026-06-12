/**
 * StatePastille — état émotionnel sélectionnable (écran R · Ressentir).
 *
 * Chaque état a sa pastille-halo colorée + un sous-titre. Le halo s'intensifie
 * à la sélection. Aucune forme pleine à contour net ne domine (halo diffus +
 * point focal discret).
 */

import { Pressable, type StyleProp, View, type ViewStyle } from 'react-native';

import { Halo } from '@/components/ui/halo';
import { Text } from '@/components/ui/text';
import { withAlpha } from '@/theme/color-utils';
import { EmotionColors, type EmotionId } from '@/theme/palette';
import { Radius, Spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/theme-context';

export type StatePastilleProps = {
  id: EmotionId;
  label: string;
  subtitle?: string;
  selected?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function StatePastille({
  id,
  label,
  subtitle,
  selected = false,
  onPress,
  style,
}: StatePastilleProps) {
  const { colors } = useTheme();
  const tint = EmotionColors[id];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={subtitle ? `${label} — ${subtitle}` : label}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: Spacing.lg,
          padding: Spacing.lg,
          borderRadius: Radius.md,
          borderCurve: 'continuous',
          borderWidth: 1,
          overflow: 'hidden',
          backgroundColor: selected ? colors.surfaceSelected : colors.surface,
          borderColor: selected ? withAlpha(tint, 0.6) : colors.border,
        },
        pressed && { opacity: 0.9 },
        style,
      ]}>
      <View style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
        <Halo
          color={tint}
          size={64}
          intensity={selected ? 0.85 : 0.5}
          style={{ position: 'absolute', top: -10, left: -10 }}
        />
        <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: tint }} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text variant="bodyLg">{label}</Text>
        {subtitle ? (
          <Text variant="bodySm" color="textMuted">
            {subtitle}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}
