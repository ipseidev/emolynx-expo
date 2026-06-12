/**
 * D4 · Clôture. Écrit l'historique (payload structuré anonyme), efface la
 * reprise, puis propose une sortie douce. Aucune célébration — halo doux, ton sobre.
 */

import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { View } from 'react-native';

import { Button, Halo, Icon, Screen, Text } from '@/components/ui';
import { getTrackById } from '@/data/catalog';
import { buildRitualPayload } from '@/lib/session-payload';
import { useHistoryStore, usePlaybackStore, useRitualStore } from '@/stores';
import { Spacing, useTheme } from '@/theme';

export default function Closing() {
  const router = useRouter();
  const { colors } = useTheme();
  const { trackId } = useLocalSearchParams<{ trackId?: string }>();

  const addRecord = useHistoryStore((s) => s.addRecord);
  const toggleFavorite = useHistoryStore((s) => s.toggleFavorite);
  const isFavorite = useHistoryStore((s) => (trackId ? s.favorites.includes(trackId) : false));
  const resetRitual = useRitualStore((s) => s.reset);
  const written = useRef(false);

  // Enregistre la séance UNE fois (payload anonyme : aucun texte libre).
  useEffect(() => {
    if (written.current || !trackId) return;
    written.current = true;
    const { before, after } = useRitualStore.getState();
    addRecord({ trackId, completedAt: Date.now(), ritual: buildRitualPayload(before, after) });
    usePlaybackStore.getState().clearResume();
  }, [trackId, addRecord]);

  const track = trackId ? getTrackById(trackId) : undefined;

  const exitTo = (href: '/home' | '/journal') => {
    resetRitual();
    router.dismissAll();
    router.navigate(href);
  };

  return (
    <Screen padded halo haloColor={colors.accent}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: Spacing.xl }}>
        <Halo color={colors.accent} size={220} intensity={0.5} breathing />
        <View style={{ gap: Spacing.md, alignItems: 'center' }}>
          <Text variant="title" center>
            Ton moment est terminé.
          </Text>
          <Text variant="bodyLg" color="textSecondary" center>
            Reviens quand tu veux. Aucune obligation.
          </Text>
        </View>
      </View>

      <View style={{ gap: Spacing.md, paddingBottom: Spacing.sm }}>
        <Button title="Retour à l’accueil" size="lg" fullWidth onPress={() => exitTo('/home')} />
        <Button
          variant="secondary"
          title="Écrire dans le journal"
          fullWidth
          onPress={() => exitTo('/journal')}
        />
        {track ? (
          <Button
            variant="ghost"
            title={isFavorite ? 'Retiré de tes favoris' : 'Ajouter à mes favoris'}
            fullWidth
            leftIcon={<Icon name="heart" size={18} tint={isFavorite ? colors.accent : colors.textSecondary} />}
            onPress={() => toggleFavorite(track.id)}
          />
        ) : null}
      </View>
    </Screen>
  );
}
