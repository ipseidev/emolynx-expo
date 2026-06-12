/**
 * Compte — déconnexion & suppression locale.
 *
 * « Supprimer mon compte » (§F1/§8.4) = purge RÉELLE et complète, vérifiable :
 * journal SQLite vidé, clés persistées (AsyncStorage) retirées, stores remis à
 * zéro, audio stoppé. La purge SERVEUR (compte + agrégats) se branchera ici
 * quand le backend existera (TODO) — aujourd'hui tout est local.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

import { clearAllEntries } from '@/lib/journal-db';
import {
  useHistoryStore,
  useJournalStore,
  usePlaybackStore,
  usePlayerStore,
  useSettingsStore,
} from '@/stores';

// Clés des stores persistés (zustand/persist) + base journal.
const PERSISTED_KEYS = ['emolynx-settings', 'emolynx-playback', 'emolynx-history'];

const DEFAULT_SETTINGS = {
  themePreference: 'system' as const,
  onboardingCompleted: false,
  pseudo: null,
  structureCode: null,
  binauralEnabled: false,
  notifProgramme: false,
  notifResume: false,
  notifMessages: false,
  hasHydrated: false,
};

/** Déconnexion : oublie l'identité, garde les données locales (journal/historique). */
export function logout(): void {
  try {
    usePlayerStore.getState().stop();
  } catch {
    // best-effort
  }
  usePlaybackStore.getState().clearResume();
  useSettingsStore.setState({ pseudo: null, structureCode: null, onboardingCompleted: false });
}

/** Suppression de compte : purge locale TOTALE. */
export async function purgeLocalData(): Promise<void> {
  try {
    usePlayerStore.getState().stop();
  } catch {
    // best-effort
  }

  // 1) Journal (SQLite) — le contenu le plus sensible.
  try {
    await clearAllEntries();
  } catch {
    // best-effort
  }

  // 2) Stores persistés (AsyncStorage).
  try {
    await AsyncStorage.multiRemove(PERSISTED_KEYS);
  } catch {
    // best-effort
  }

  // TODO(backend) : purge serveur (compte lié au pseudo + retrait des agrégats), via expo-secure-store pour le token.

  // 3) Remise à zéro en mémoire (l'UI reflète immédiatement la suppression).
  useHistoryStore.setState({ history: [], favorites: [] });
  useJournalStore.setState({ entries: [], hydrated: false });
  usePlaybackStore.getState().clearResume();
  useSettingsStore.setState(DEFAULT_SETTINGS);
}
