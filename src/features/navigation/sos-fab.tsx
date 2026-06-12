/**
 * Bouton SOS flottant (PROJECT_SPEC §4.5).
 * Persistant en bas à droite au-dessus de la tab bar, contour ocre. Se décale
 * vers le haut quand le mini-player est visible. Ouvre directement /sos.
 */

import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Halo, Text } from '@/components/ui';
import { usePlayerStore } from '@/stores';
import { Layout, Radius, Spacing, useTheme } from '@/theme';

const SIZE = 58;

export function SosFab() {
  const router = useRouter();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const playerVisible = usePlayerStore((s) => s.mode !== 'hidden');

  const bottom =
    insets.bottom +
    Layout.tabBarHeight +
    Spacing.md +
    (playerVisible ? Layout.miniPlayerHeight + Spacing.sm : 0);

  return (
    <View
      pointerEvents="box-none"
      style={{ position: 'absolute', right: Spacing.lg, bottom, width: SIZE, height: SIZE }}>
      <Halo
        color={colors.sos}
        size={SIZE + 28}
        intensity={0.4}
        style={{ position: 'absolute', top: -14, left: -14 }}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="SOS — j’ai besoin d’aide maintenant"
        onPress={() => router.push('/sos')}
        style={({ pressed }) => [
          {
            width: SIZE,
            height: SIZE,
            borderRadius: Radius.pill,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: colors.surface,
            borderWidth: 1.5,
            borderColor: colors.sos,
          },
          pressed && { opacity: 0.85 },
        ]}>
        <Text variant="mono" style={{ color: colors.sos }} uppercase>
          SOS
        </Text>
      </Pressable>
    </View>
  );
}
