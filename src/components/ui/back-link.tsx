/**
 * BackLink — retour discret « ‹ Libellé » (fil d'Ariane sobre).
 */

import { useRouter } from 'expo-router';
import { Pressable } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Spacing } from '@/theme/spacing';

export type BackLinkProps = {
  label?: string;
  onPress?: () => void;
};

export function BackLink({ label = 'Retour', onPress }: BackLinkProps) {
  const router = useRouter();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Retour : ${label}`}
      onPress={onPress ?? (() => router.back())}
      hitSlop={12}
      style={({ pressed }) => [
        { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, alignSelf: 'flex-start' },
        pressed && { opacity: 0.7 },
      ]}>
      <Icon name="chevron-left" size={20} color="textSecondary" />
      <Text variant="mono" color="textSecondary" uppercase>
        {label}
      </Text>
    </Pressable>
  );
}
