/**
 * Résolution de la source audio d'une piste.
 *
 * Ordre : téléchargement hors ligne (futur) -> source backend -> placeholder dev
 * -> null (qui déclenche le moteur de repli par timer). Point d'extension unique
 * pour le download offline (§3) — non implémenté en V1.
 */

import type { AudioSource as ExpoAudioSource } from 'expo-audio';

import { BINAURAL_SOURCE_DEV, DEV_AUDIO_SOURCES } from '@/data/audio-sources';
import type { AudioTrack } from '@/data/catalog';

export type AudioSource = ExpoAudioSource;

export function resolveSource(track: AudioTrack): AudioSource | null {
  // TODO(offline) : if (downloads[track.id]) return downloads[track.id];
  if (track.source != null) return track.source;
  if (__DEV__) return DEV_AUDIO_SOURCES[track.id] ?? null;
  return null;
}

export function resolveBinaural(track: AudioTrack): AudioSource | null {
  if (!track.binaural) return null;
  if (track.binauralSource != null) return track.binauralSource;
  if (__DEV__) return BINAURAL_SOURCE_DEV ?? null;
  return null;
}
