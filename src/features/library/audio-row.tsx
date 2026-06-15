/**
 * AudioRow — ligne d'audio dans une liste (catégorie, séances, favoris).
 * Tap -> fiche audio (C3). Pas de play direct ici : la fiche est le hub.
 */

import { Pressable, View } from 'react-native';

import { Halo, Icon, Text } from '@/components/ui';
import { type AudioTrack, durationText } from '@/data/catalog';
import { EmotionColors, Radius, Spacing, useTheme } from '@/theme';

export type AudioRowProps = {
  track: AudioTrack;
  onPress: () => void;
  /** Texte secondaire à droite du titre (ex. date d'écoute). Défaut : format · durée. */
  meta?: string;
};

export function AudioRow({ track, onPress, meta }: AudioRowProps) {
  const { colors } = useTheme();
  const tint = track.category === 'son' ? EmotionColors.fatigue : colors.accent;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${track.title} — ${meta ?? durationText(track)}`}
      onPress={onPress}
      style={({ pressed }) => [
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: Spacing.lg,
          paddingVertical: Spacing.lg,
          borderRadius: Radius.md,
        },
        pressed && { opacity: 0.7 },
      ]}>
      <View style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}>
        <Halo color={tint} size={56} intensity={0.55} style={{ position: 'absolute', top: -8, left: -8 }} />
        <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: tint }} />
      </View>
      <View style={{ flex: 1, gap: Spacing.xs }}>
        <Text variant="bodyLg" numberOfLines={1}>
          {track.title}
        </Text>
        <Text variant="mono" color="textMuted" uppercase>
          {meta ?? `${track.format} · ${durationText(track)}`}
        </Text>
      </View>
      <Icon name="chevron-right" size={20} color="textMuted" />
    </Pressable>
  );
}
