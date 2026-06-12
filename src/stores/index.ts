/**
 * État global — Zustand.
 *
 * Convention :
 * - **Réglages persistés** (préférences durables) → `settings-store` (middleware
 *   `persist` sur AsyncStorage). N'y mettre AUCUNE donnée identifiante.
 * - **État éphémère** (lecteur audio en cours, rituel en cours, etc.) → un store
 *   `create(...)` SANS persist, à créer au moment du besoin (un fichier par
 *   domaine : `player-store.ts`, `ritual-store.ts`…).
 * - Données sensibles (token/pseudo) → `expo-secure-store`, jamais ici.
 * - Texte du journal → `expo-sqlite`, 100 % local, jamais dans un store global.
 *
 * Toujours consommer via un sélecteur (`useStore(s => s.champ)`) pour limiter
 * les re-renders.
 */

export { useSettingsStore } from '@/stores/settings-store';
export type { SettingsState } from '@/stores/settings-store';
export { usePlaybackStore } from '@/stores/playback-store';
export type { PlaybackState, ResumePoint } from '@/stores/playback-store';
export { useRitualStore } from '@/stores/ritual-store';
export type { RitualStoreState, OtherFlagField } from '@/stores/ritual-store';
export { usePlayerStore } from '@/stores/player-store';
export type { PlayerState, PlayerMode, SessionMode } from '@/stores/player-store';
export { useHistoryStore } from '@/stores/history-store';
export type { HistoryState, SessionRecord } from '@/stores/history-store';
export { useJournalStore } from '@/stores/journal-store';
export type { JournalState } from '@/stores/journal-store';
