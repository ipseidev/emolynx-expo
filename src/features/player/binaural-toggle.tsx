/**
 * Toggle « Fond sonore binaural » — libellé + sous-texte + interrupteur brandé.
 */

import { View } from 'react-native';

import { Text, Toggle } from '@/components/ui';
import { Spacing } from '@/theme';

export type BinauralToggleProps = {
  value: boolean;
  onChange: (value: boolean) => void;
};

export function BinauralToggle({ value, onChange }: BinauralToggleProps) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.lg, paddingVertical: Spacing.md }}>
      <View style={{ flex: 1, gap: 2 }}>
        <Text variant="label">Fond sonore binaural</Text>
        <Text variant="bodySm" color="textMuted">
          à toi de l’activer · hors SOS
        </Text>
      </View>
      <Toggle value={value} onChange={onChange} accessibilityLabel="Fond sonore binaural" />
    </View>
  );
}
