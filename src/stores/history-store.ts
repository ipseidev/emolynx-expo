/**
 * Historique d'écoute + favoris + payloads de rituel — PERSISTÉ (AsyncStorage).
 *
 * Local d'abord (en attendant le backend, §8.2). Ne contient QUE des données
 * structurées anonymes : aucun texte libre (le payload est filtré par
 * buildRitualPayload). Sert à « Mes séances » (C4) et à la recommandation.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { RitualPayload } from '@/lib/session-payload';

export type SessionRecord = {
  trackId: string;
  /** Horodatage de fin (ms epoch). */
  completedAt: number;
  /** Payload structuré anonyme du rituel (absent pour les sons). */
  ritual?: RitualPayload;
};

export type HistoryState = {
  history: SessionRecord[];
  favorites: string[];
  addRecord: (record: SessionRecord) => void;
  toggleFavorite: (trackId: string) => void;
  isFavorite: (trackId: string) => boolean;
};

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set, get) => ({
      history: [],
      favorites: [],
      addRecord: (record) => set((s) => ({ history: [record, ...s.history].slice(0, 200) })),
      toggleFavorite: (trackId) =>
        set((s) => ({
          favorites: s.favorites.includes(trackId)
            ? s.favorites.filter((id) => id !== trackId)
            : [trackId, ...s.favorites],
        })),
      isFavorite: (trackId) => get().favorites.includes(trackId),
    }),
    {
      name: 'emolynx-history',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ history: s.history, favorites: s.favorites }),
    },
  ),
);
