/**
 * En-tête du parcours : retour ‹ + micro-repère mono + lien Passer, puis la
 * barre R-I-T-U-A-L. Le retour au 1er écran demande confirmation d'abandon.
 */

import { Pressable, View } from 'react-native';

import { Icon, Text } from '@/components/ui';
import { RitualProgress } from '@/features/session/ritual-progress';
import type { SessionPhase } from '@/features/session/use-session-flow';
import { Spacing } from '@/theme';

export type SessionHeaderProps = {
  phase: SessionPhase;
  index: number;
  total: number;
  onBack: () => void;
  onSkip: () => void;
};

export function SessionHeader({ phase, index, total, onBack, onSkip }: SessionHeaderProps) {
  const phaseLabel = phase === 'before' ? 'Avant' : 'Après';

  return (
    <View style={{ gap: Spacing.lg }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Retour" onPress={onBack} hitSlop={12}>
          <Icon name={index === 0 ? 'x' : 'chevron-left'} size={22} color="textSecondary" />
        </Pressable>
        <Text variant="mono" color="textMuted" uppercase>
          {`Rituel · ${phaseLabel} · ${index + 1}/${total}`}
        </Text>
        <Pressable accessibilityRole="button" accessibilityLabel="Passer" onPress={onSkip} hitSlop={12}>
          <Text variant="label" color="textSecondary">
            Passer
          </Text>
        </Pressable>
      </View>
      <RitualProgress activeIndex={index} />
    </View>
  );
}
