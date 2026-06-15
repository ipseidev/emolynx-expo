/**
 * C2 · Liste d'une catégorie. Filtres par thème, liste d'audios -> fiche (C3).
 */

import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { BackLink, Chip, Screen, Text } from '@/components/ui';
import {
  type AudioCategory,
  CATEGORY_META,
  SON_KINDS,
  sonKindsInCatalog,
  THEME_LABELS,
  themesInCategory,
  tracksByCategory,
} from '@/data/catalog';
import { AudioRow } from '@/features/library/audio-row';
import { Spacing } from '@/theme';

const CATEGORIES: AudioCategory[] = ['court', 'long', 'programme', 'son'];

export default function Category() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [filter, setFilter] = useState<string | null>(null);

  if (!id || !CATEGORIES.includes(id as AudioCategory)) {
    return <Redirect href="/bibliotheque" />;
  }
  const cat = id as AudioCategory;
  const meta = CATEGORY_META[cat];
  const isSon = cat === 'son';

  // Sons : filtres par sous-catégorie (nature / binaural / sonothérapie).
  // Autres catégories : filtres par thème.
  const filters = isSon
    ? sonKindsInCatalog().map((k) => k.id as string)
    : themesInCategory(cat);
  const filterLabel = (f: string) =>
    isSon ? (SON_KINDS.find((k) => k.id === f)?.label ?? f) : (THEME_LABELS[f] ?? f);

  const all = tracksByCategory(cat);
  const tracks = filter
    ? all.filter((t) => (isSon ? t.sonKind === filter : t.theme.includes(filter)))
    : all;

  return (
    <Screen scroll padded>
      <BackLink label="Bibliothèque" />
      <Text variant="title">{`${meta.label}.`}</Text>

      {filters.length > 1 ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm }}>
          <Chip label="Tous" selected={filter === null} onPress={() => setFilter(null)} />
          {filters.map((f) => (
            <Chip
              key={f}
              label={filterLabel(f)}
              selected={filter === f}
              onPress={() => setFilter(filter === f ? null : f)}
            />
          ))}
        </View>
      ) : null}

      <View>
        {tracks.map((t) => (
          <AudioRow
            key={t.id}
            track={t}
            onPress={() => router.push({ pathname: '/bibliotheque/audio/[id]', params: { id: t.id } })}
          />
        ))}
        {tracks.length === 0 ? (
          <Text variant="body" color="textMuted">
            Rien ici pour ce filtre.
          </Text>
        ) : null}
      </View>

      <View style={{ height: Spacing.xl }} />
    </Screen>
  );
}
