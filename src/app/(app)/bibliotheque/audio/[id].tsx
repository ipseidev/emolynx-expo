/**
 * C3 · Fiche audio. Visuel halo, métadonnées, favori privé, « Démarrer » ->
 * parcours de séance (rituel -> lecteur -> rituel -> clôture).
 */

import { Redirect, useLocalSearchParams } from 'expo-router';
import { Pressable, View } from 'react-native';

import { BackLink, Button, Halo, Icon, Screen, Text } from '@/components/ui';
import { type AudioCategory, CATEGORY_META, durationText, getTrackById } from '@/data/catalog';
import { launchTrack } from '@/lib/session-launch';
import { useHistoryStore } from '@/stores';
import { EmotionColors, Spacing, type ThemeColors, useTheme } from '@/theme';

const TINT: Record<AudioCategory, (c: ThemeColors) => string> = {
  court: (c) => c.accent,
  long: () => EmotionColors.triste,
  programme: () => EmotionColors.serein,
  son: () => EmotionColors.fatigue,
};

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flex: 1, gap: Spacing.sm }}>
      <Text variant="mono" color="textMuted" uppercase>
        {label}
      </Text>
      <Text variant="bodySm">{value}</Text>
    </View>
  );
}

export default function AudioFiche() {
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const track = id ? getTrackById(id) : undefined;
  const isFavorite = useHistoryStore((s) => (id ? s.favorites.includes(id) : false));
  const toggleFavorite = useHistoryStore((s) => s.toggleFavorite);

  if (!track) {
    return <Redirect href="/bibliotheque" />;
  }
  const tint = TINT[track.category](colors);

  return (
    <Screen scroll padded haloColor={tint}>
      <BackLink label="Bibliothèque" />

      <View style={{ height: 200, alignItems: 'center', justifyContent: 'center' }}>
        <Halo color={tint} size={220} intensity={0.6} breathing />
      </View>

      <View style={{ gap: Spacing.md }}>
        <Text variant="mono" color="textMuted" uppercase>
          {`${CATEGORY_META[track.category].label} · ${durationText(track)}`}
        </Text>
        <Text variant="title">{track.title}</Text>
        <Text variant="bodyLg" color="textSecondary">
          {track.description}
        </Text>
      </View>

      <View style={{ flexDirection: 'row', gap: Spacing.lg, marginTop: Spacing.xs }}>
        <Meta label="Durée" value={durationText(track)} />
        <Meta label="Format" value={track.format} />
        {track.posture ? <Meta label="Posture" value={track.posture} /> : null}
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityState={{ selected: isFavorite }}
        accessibilityLabel={isFavorite ? 'Dans tes favoris' : 'Ajouter à mes favoris'}
        onPress={() => toggleFavorite(track.id)}
        style={({ pressed }) => [
          { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, alignSelf: 'flex-start' },
          pressed && { opacity: 0.7 },
        ]}>
        <Icon name="heart" size={20} tint={isFavorite ? colors.accent : colors.textSecondary} />
        <Text variant="label" color={isFavorite ? 'text' : 'textSecondary'}>
          {isFavorite ? 'Dans tes favoris' : 'Ajouter à mes favoris'}
        </Text>
      </Pressable>

      <View style={{ flex: 1 }} />

      <View style={{ gap: Spacing.md }}>
        <Button title="Démarrer" size="lg" fullWidth onPress={() => launchTrack(track)} />
        <Text variant="bodySm" color="textMuted" center>
          Pas de notation, pas de partage. Tes favoris restent privés.
        </Text>
      </View>
    </Screen>
  );
}
