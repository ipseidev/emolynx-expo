/**
 * Journal — store d'UI (Zustand) au-dessus de SQLite.
 *
 * VOLONTAIREMENT NON persisté (pas de middleware `persist`) : la persistance,
 * c'est SQLite (local, §8.1). Ce store ne fait que MIROIR en mémoire pour la
 * réactivité ; il n'écrit jamais sur AsyncStorage ni sur le réseau.
 */

import { create } from 'zustand';

import {
  createEntry,
  deleteEntry,
  type JournalDraft,
  type JournalEntry,
  listEntries,
  updateEntry,
} from '@/lib/journal-db';

export type JournalState = {
  entries: JournalEntry[];
  hydrated: boolean;
  init: () => Promise<void>;
  refresh: () => Promise<void>;
  add: (draft: JournalDraft) => Promise<void>;
  edit: (id: number, draft: JournalDraft) => Promise<void>;
  remove: (id: number) => Promise<void>;
  getById: (id: number) => JournalEntry | undefined;
};

export const useJournalStore = create<JournalState>((set, get) => ({
  entries: [],
  hydrated: false,

  init: async () => {
    if (get().hydrated) return;
    const entries = await listEntries();
    set({ entries, hydrated: true });
  },
  refresh: async () => {
    set({ entries: await listEntries() });
  },
  add: async (draft) => {
    await createEntry(draft);
    await get().refresh();
  },
  edit: async (id, draft) => {
    await updateEntry(id, draft);
    await get().refresh();
  },
  remove: async (id) => {
    await deleteEntry(id);
    await get().refresh();
  },
  getById: (id) => get().entries.find((e) => e.id === id),
}));
