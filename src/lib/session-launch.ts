/**
 * Lancement d'une séance — point d'entrée partagé (accueil, bibliothèque, fiche).
 *
 * - Son -> lecteur direct (pas de rituel).
 * - Autre -> parcours de séance (rituel AVANT) via le modal /session.
 * - Reprise -> lecteur direct à la position sauvegardée (le lecteur est un
 *   overlay racine, pas de navigation requise).
 */

import { router } from 'expo-router';

import type { AudioTrack } from '@/data/catalog';
import { getTrackById, tracksByCategory } from '@/data/catalog';
import { usePlaybackStore, usePlayerStore } from '@/stores';

export function launchTrack(track: AudioTrack) {
  if (track.category === 'son') {
    usePlayerStore.getState().load(track, { sessionMode: 'son' });
  } else {
    router.push({ pathname: '/session', params: { trackId: track.id } });
  }
}

/**
 * « Audios longs personnalisés » : on entre DIRECTEMENT dans le questionnaire
 * AVANT (pas de liste de thèmes). La séance sera un jour construite à partir des
 * « briques » RITUAL ; en attendant, on joue un audio long par défaut à la fin.
 */
export function launchLongSession() {
  const [first] = tracksByCategory('long');
  if (first) launchTrack(first);
}

export function resumePlayback() {
  const resume = usePlaybackStore.getState().resume;
  if (!resume) return;
  const track = getTrackById(resume.trackId);
  if (!track) return;
  usePlayerStore.getState().load(track, {
    startAt: resume.positionSec,
    sessionMode: track.category === 'son' ? 'son' : 'ritual',
  });
}
