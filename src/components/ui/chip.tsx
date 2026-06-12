/**
 * Chip — puce sélectionnable (filtres, lieux, ressources).
 * Toggle sobre, sans gamification.
 */

import { Pressable, type StyleProp, type ViewStyle } from 'react-native';

import { Text } from '@/components/ui/text';
import { Radius, Spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/theme-context';

export type ChipProps = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function Chip({ label, selected = false, onPress, style }: ChipProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [
        {
          paddingHorizontal: Spacing.lg,
          height: 40,
          borderRadius: Radius.pill,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 1,
          backgroundColor: selected ? colors.surfaceSelected : colors.surfaceMuted,
          borderColor: selected ? colors.accent : colors.border,
        },
        pressed && { opacity: 0.8 },
        style,
      ]}>
      <Text variant="label" style={{ color: selected ? colors.text : colors.textSecondary }}>
        {label}
      </Text>
    </Pressable>
  );
}
