/**
 * Button — action du design system.
 *
 * Variantes : `primary` (accent plein) · `secondary` (surface + filet) ·
 * `ghost` (texte seul) · `sos` (contour ocre réservé). Capsule, cible tactile
 * ≥ 48px. Retour au press sobre (pas de bounce).
 */

import { type ReactNode } from 'react';
import { Pressable, type StyleProp, View, type ViewStyle } from 'react-native';

import { Text } from '@/components/ui/text';
import { Layout, Radius, Spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/theme-context';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'sos';

export type ButtonProps = {
  title?: string;
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: 'md' | 'lg';
  onPress?: () => void;
  disabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function Button({
  title,
  children,
  variant = 'primary',
  size = 'md',
  onPress,
  disabled,
  fullWidth,
  leftIcon,
  style,
}: ButtonProps) {
  const { colors } = useTheme();

  const tones: Record<ButtonVariant, { bg: string; fg: string; border: string; borderWidth: number }> = {
    primary: { bg: colors.accent, fg: colors.textOnAccent, border: 'transparent', borderWidth: 0 },
    secondary: { bg: colors.surface, fg: colors.text, border: colors.borderStrong, borderWidth: 1.5 },
    ghost: { bg: 'transparent', fg: colors.accent, border: 'transparent', borderWidth: 0 },
    sos: { bg: colors.sosSurface, fg: colors.sos, border: colors.sos, borderWidth: 1.5 },
  };
  const tone = tones[variant];
  const height = size === 'lg' ? 56 : Layout.minTouchTarget;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: !!disabled }}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        {
          height,
          minHeight: Layout.minTouchTarget,
          borderRadius: Radius.pill,
          paddingHorizontal: Spacing.xxl,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: Spacing.sm,
          backgroundColor: tone.bg,
          borderWidth: tone.borderWidth,
          borderColor: tone.border,
        },
        fullWidth && { alignSelf: 'stretch' },
        disabled && { opacity: 0.4 },
        pressed && !disabled && { opacity: 0.82 },
        style,
      ]}>
      {leftIcon ? <View>{leftIcon}</View> : null}
      {title ? (
        <Text variant="label" style={{ color: tone.fg }}>
          {title}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}
