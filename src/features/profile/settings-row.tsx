/**
 * SettingsRow — ligne de réglage : libellé (+ sous-titre) à gauche, valeur /
 * interrupteur / chevron à droite. Filet de séparation en bas.
 */

import { type ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Icon, Text } from '@/components/ui';
import { Layout, Spacing, useTheme } from '@/theme';

export type SettingsRowProps = {
  label: string;
  value?: string;
  subtitle?: string;
  onPress?: () => void;
  right?: ReactNode;
  showChevron?: boolean;
};

export function SettingsRow({ label, value, subtitle, onPress, right, showChevron }: SettingsRowProps) {
  const { colors } = useTheme();

  const content = (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.md,
        paddingVertical: Spacing.md,
        minHeight: Layout.minTouchTarget,
        borderBottomWidth: Layout.hairline,
        borderBottomColor: colors.border,
      }}>
      <View style={{ flex: 1, gap: 2 }}>
        <Text variant="bodyLg">{label}</Text>
        {subtitle ? (
          <Text variant="bodySm" color="textMuted">
            {subtitle}
          </Text>
        ) : null}
      </View>
      {value ? (
        <Text variant="bodySm" color="textMuted">
          {value}
        </Text>
      ) : null}
      {right}
      {showChevron ? <Icon name="chevron-right" size={20} color="textMuted" /> : null}
    </View>
  );

  if (!onPress) return content;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => (pressed ? { opacity: 0.7 } : undefined)}>
      {content}
    </Pressable>
  );
}
