/**
 * État de lecture audio.
 *
 * Pour l'instant : uniquement le point de reprise d'une séance interrompue,
 * persisté pour survivre au redémarrage (§6 — carte « Reprendre où tu en
 * étais » de B1). L'état de lecture en direct (piste courante, position,
 * play/pause) viendra ici quand le lecteur sera construit (non persisté).
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type ResumePoint = {
  trackId: string;
  positionSec: number;
  durationSec: number;
};

export type PlaybackState = {
  resume: ResumePoint | null;
  setResume: (resume: ResumePoint) => void;
  clearResume: () => void;
};

export const usePlaybackStore = create<PlaybackState>()(
  persist(
    (set) => ({
      resume: null,
      setResume: (resume) => set({ resume }),
      clearResume: () => set({ resume: null }),
    }),
    {
      name: 'emolynx-playback',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
