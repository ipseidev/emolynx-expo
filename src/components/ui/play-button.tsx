/**
 * PlayButton — bouton de lecture circulaire (accent plein).
 */

import { Pressable, type StyleProp, type ViewStyle } from 'react-native';

import { Icon, type IconName } from '@/components/ui/icon';
import { Radius } from '@/theme/spacing';
import { useTheme } from '@/theme/theme-context';

export type PlayButtonProps = {
  onPress?: () => void;
  size?: number;
  icon?: IconName;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
};

export function PlayButton({ onPress, size = 48, icon = 'play', style, accessibilityLabel }: PlayButtonProps) {
  const { colors } = useTheme();
  const label = accessibilityLabel ?? (icon === 'pause' ? 'Pause' : 'Lecture');
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        {
          width: size,
          height: size,
          borderRadius: Radius.pill,
          backgroundColor: colors.accent,
          alignItems: 'center',
          justifyContent: 'center',
        },
        pressed && { opacity: 0.85 },
        style,
      ]}>
      <Icon name={icon} size={Math.round(size * 0.42)} tint={colors.textOnAccent} />
    </Pressable>
  );
}
