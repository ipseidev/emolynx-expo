/**
 * Édition d'une entrée du journal existante (réutilise JournalComposer).
 */

import { Redirect, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';

import { JournalComposer } from '@/features/journal/journal-composer';
import { getEntry, type JournalEntry } from '@/lib/journal-db';

export default function JournalEntryEdit() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const [entry, setEntry] = useState<JournalEntry | null | undefined>(undefined);

  useEffect(() => {
    const n = Number(id);
    if (!id || Number.isNaN(n)) {
      setEntry(null);
      return;
    }
    getEntry(n)
      .then(setEntry)
      .catch(() => setEntry(null));
  }, [id]);

  if (entry === undefined) return null; // chargement (bref)
  if (entry === null) return <Redirect href="/journal" />;
  return <JournalComposer entry={entry} />;
}
