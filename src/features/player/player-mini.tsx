/**
 * Mini-player persistant — overlay racine au-dessus de la tab bar.
 * Tap = ré-agrandir. Si le rituel s'est terminé pendant que c'était minimisé
 * (pendingAfter), il propose de continuer (sans voler le focus).
 *
 * NOTE device : la hauteur de la tab bar native (NativeTabs) n'est pas exposée ;
 * l'offset est une approximation à valider sur iOS + Android.
 */

import { Pressable, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Halo, Icon, Text } from '@/components/ui';
import { getTrackById } from '@/data/catalog';
import { usePlayerStore } from '@/stores';
import { Layout, Radius, Spacing, ThemeScope, useColors } from '@/theme';

export type PlayerMiniProps = {
  onExpand: () => void;
  onContinue: () => void;
  onClose: () => void;
};

function PlayerMiniContent({ onExpand, onContinue, onClose }: PlayerMiniProps) {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const trackId = usePlayerStore((s) => s.sessionTrackId);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const pendingAfter = usePlayerStore((s) => s.pendingAfter);
  const toggle = usePlayerStore((s) => s.toggle);

  const track = trackId ? getTrackById(trackId) : undefined;
  if (!track) return null;

  return (
    <View
      style={{
        position: 'absolute',
        left: Spacing.md,
        right: Spacing.md,
        bottom: insets.bottom + Layout.tabBarHeight + Spacing.xs,
      }}>
      <Pressable
        accessibilityRole="button"
        onPress={pendingAfter ? onContinue : onExpand}
        style={({ pressed }) => [{ borderRadius: Radius.lg, overflow: 'hidden' }, pressed && { opacity: 0.92 }]}>
        <BlurView
          intensity={40}
          tint="dark"
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: Spacing.md,
            paddingVertical: Spacing.sm,
            paddingHorizontal: Spacing.md,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
          }}>
          <View style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}>
            <Halo color={colors.accent} size={48} intensity={0.7} style={{ position: 'absolute', top: -6, left: -6 }} />
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.accent }} />
          </View>

          <View style={{ flex: 1, gap: 1 }}>
            {pendingAfter ? (
              <Text variant="mono" color="textMuted" uppercase>
                Séance terminée
              </Text>
            ) : null}
            <Text variant="label" numberOfLines={1}>
              {pendingAfter ? 'Reviens à ton ressenti' : track.title}
            </Text>
          </View>

          {pendingAfter ? (
            <Icon name="chevron-right" size={22} color="textSecondary" />
          ) : (
            <Pressable accessibilityRole="button" accessibilityLabel={isPlaying ? 'Pause' : 'Lecture'} onPress={toggle} hitSlop={10}>
              <Icon name={isPlaying ? 'pause' : 'play'} size={22} color="text" />
            </Pressable>
          )}

          <Pressable accessibilityRole="button" accessibilityLabel="Terminer" onPress={onClose} hitSlop={10}>
            <Icon name="x" size={20} color="textMuted" />
          </Pressable>
        </BlurView>
      </Pressable>
    </View>
  );
}

export function PlayerMini(props: PlayerMiniProps) {
  return (
    <ThemeScope scheme="dark">
      <PlayerMiniContent {...props} />
    </ThemeScope>
  );
}
