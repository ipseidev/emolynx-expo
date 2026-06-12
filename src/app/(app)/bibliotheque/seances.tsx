/**
 * C4 · Mes séances — onglets Historique / Favoris.
 */

import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { BackLink, Chip, Screen, Text } from '@/components/ui';
import { durationText, getTrackById } from '@/data/catalog';
import { AudioRow } from '@/features/library/audio-row';
import { useHistoryStore } from '@/stores';
import { Spacing } from '@/theme';

const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
function formatDate(ms: number): string {
  const d = new Date(ms);
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

type Tab = 'historique' | 'favoris';

export default function Seances() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('historique');
  const history = useHistoryStore((s) => s.history);
  const favorites = useHistoryStore((s) => s.favorites);

  const goFiche = (id: string) =>
    router.push({ pathname: '/bibliotheque/audio/[id]', params: { id } });

  return (
    <Screen scroll padded>
      <BackLink label="Bibliothèque" />
      <Text variant="title">Mes séances.</Text>

      <View style={{ flexDirection: 'row', gap: Spacing.sm }}>
        <Chip label="Historique" selected={tab === 'historique'} onPress={() => setTab('historique')} />
        <Chip label="Favoris" selected={tab === 'favoris'} onPress={() => setTab('favoris')} />
      </View>

      {tab === 'historique' ? (
        history.length === 0 ? (
          <Text variant="body" color="textMuted">
            Aucune séance pour l’instant. Ton historique apparaîtra ici.
          </Text>
        ) : (
          <View>
            {history.map((rec) => {
              const track = getTrackById(rec.trackId);
              if (!track) return null;
              return (
                <AudioRow
                  key={`${rec.trackId}-${rec.completedAt}`}
                  track={track}
                  meta={`${formatDate(rec.completedAt)} · ${durationText(track)}`}
                  onPress={() => goFiche(track.id)}
                />
              );
            })}
          </View>
        )
      ) : favorites.length === 0 ? (
        <Text variant="body" color="textMuted">
          Aucun favori pour l’instant. Tes favoris restent privés.
        </Text>
      ) : (
        <View>
          {favorites.map((id) => {
            const track = getTrackById(id);
            if (!track) return null;
            return <AudioRow key={id} track={track} onPress={() => goFiche(id)} />;
          })}
        </View>
      )}

      <View style={{ height: Spacing.xl }} />
    </Screen>
  );
}
