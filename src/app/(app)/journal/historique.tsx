/**
 * E2 · Historique du journal. Filtres Tout / Cette semaine / Ce mois-ci.
 * Liste antéchronologique, tap -> lecture/édition. Tout reste local.
 */

import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';

import { BackLink, Chip, Screen, Text } from '@/components/ui';
import { shortDate, timeOfDay } from '@/lib/date-fr';
import type { JournalEntry } from '@/lib/journal-db';
import { useJournalStore } from '@/stores';
import { Layout, Spacing, useTheme } from '@/theme';

type Filter = 'tout' | 'semaine' | 'mois';
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

function extract(e: JournalEntry): string {
  return e.body.trim() || e.victory.trim() || e.intention.trim() || '—';
}

export default function Historique() {
  const router = useRouter();
  const { colors } = useTheme();
  const init = useJournalStore((s) => s.init);
  const entries = useJournalStore((s) => s.entries);
  const [filter, setFilter] = useState<Filter>('tout');

  useEffect(() => {
    init();
  }, [init]);

  const now = Date.now();
  const today = new Date(now);
  const filtered = entries.filter((e) => {
    if (filter === 'semaine') return e.createdAt >= now - WEEK_MS;
    if (filter === 'mois') {
      const d = new Date(e.createdAt);
      return d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
    }
    return true;
  });

  return (
    <Screen scroll padded>
      <BackLink label="Journal" />
      <Text variant="title">Tes entrées.</Text>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm }}>
        <Chip label="Tout" selected={filter === 'tout'} onPress={() => setFilter('tout')} />
        <Chip label="Cette semaine" selected={filter === 'semaine'} onPress={() => setFilter('semaine')} />
        <Chip label="Ce mois-ci" selected={filter === 'mois'} onPress={() => setFilter('mois')} />
      </View>

      {filtered.length === 0 ? (
        <Text variant="body" color="textMuted">
          {entries.length === 0
            ? 'Rien encore. Ce que tu écriras restera ici, pour toi.'
            : 'Aucune entrée sur cette période.'}
        </Text>
      ) : (
        <View>
          {filtered.map((e) => (
            <Pressable
              key={e.id}
              accessibilityRole="button"
              accessibilityLabel={`Entrée du ${shortDate(e.createdAt)}`}
              onPress={() => router.push({ pathname: '/journal/entry/[id]', params: { id: String(e.id) } })}
              style={({ pressed }) => [
                {
                  paddingVertical: Spacing.md,
                  borderBottomWidth: Layout.hairline,
                  borderBottomColor: colors.border,
                  gap: 4,
                },
                pressed && { opacity: 0.7 },
              ]}>
              <Text variant="mono" color="textMuted" uppercase>
                {`${shortDate(e.createdAt)} · ${timeOfDay(e.createdAt)}`}
              </Text>
              <Text variant="body" numberOfLines={2}>
                {extract(e)}
              </Text>
            </Pressable>
          ))}
        </View>
      )}

      <Text variant="bodySm" color="textMuted" center style={{ marginTop: Spacing.md }}>
        Aucune entrée du journal ne quitte cet appareil.
      </Text>
      <View style={{ height: Spacing.xl }} />
    </Screen>
  );
}
