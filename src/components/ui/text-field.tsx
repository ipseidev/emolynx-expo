/**
 * TextField — champ de saisie thémé (pseudo, code structure…).
 *
 * Label en micro-repère mono, champ souligné sobre, filet qui passe en accent
 * au focus. Message d'aide / d'erreur optionnel sous le champ.
 */

import { useState } from 'react';
import {
  type StyleProp,
  TextInput,
  type TextInputProps,
  View,
  type ViewStyle,
} from 'react-native';

import { Text } from '@/components/ui/text';
import { FontFamily } from '@/theme/typography';
import { Spacing } from '@/theme/spacing';
import { useTheme } from '@/theme/theme-context';

export type TextFieldProps = Omit<TextInputProps, 'style' | 'placeholderTextColor'> & {
  value: string;
  onChangeText: (text: string) => void;
  /** Micro-repère mono affiché au-dessus (ex. « PSEUDONYME »). */
  label?: string;
  /** Mention à droite du label (ex. « optionnel »). */
  trailing?: string;
  /** Texte d'aide / d'erreur sous le champ. */
  hint?: string;
  tone?: 'default' | 'error';
  /** Police monospace + interlettrage (pour un code). */
  mono?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function TextField({
  value,
  onChangeText,
  label,
  trailing,
  hint,
  tone = 'default',
  mono = false,
  style,
  ...inputProps
}: TextFieldProps) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);

  const borderColor =
    tone === 'error' ? colors.sos : focused ? colors.accent : colors.borderStrong;

  return (
    <View style={[{ gap: Spacing.sm }, style]}>
      {(label || trailing) && (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          {label ? (
            <Text variant="mono" color="textMuted" uppercase>
              {label}
            </Text>
          ) : (
            <View />
          )}
          {trailing ? (
            <Text variant="mono" color="textMuted" uppercase>
              {trailing}
            </Text>
          ) : null}
        </View>
      )}

      <TextInput
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholderTextColor={colors.textMuted}
        selectionColor={colors.accent}
        style={{
          color: colors.text,
          fontFamily: mono ? FontFamily.monoMedium : FontFamily.body,
          fontSize: mono ? 20 : 18,
          lineHeight: mono ? 26 : 26,
          letterSpacing: mono ? 8 : 0,
          paddingVertical: Spacing.md,
          borderBottomWidth: 1.5,
          borderColor,
        }}
        {...inputProps}
        accessibilityLabel={inputProps.accessibilityLabel ?? label}
      />

      {hint ? (
        <Text variant="bodySm" color={tone === 'error' ? 'sos' : 'textMuted'}>
          {hint}
        </Text>
      ) : null}
    </View>
  );
}
