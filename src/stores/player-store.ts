/**
 * État de lecture EN DIRECT — ÉPHÉMÈRE, PRIMITIVES ONLY.
 *
 * L'instance audio (SharedObject mutable) vit dans le moteur, au niveau module,
 * JAMAIS dans ce state (exigence reactCompiler). Ce store orchestre : mode audio
 * global, contrôles écran verrouillé, binaural, et signale la fin d'audio
 * (finishTick) que la machine d'étapes observe pour enchaîner sur le rituel après.
 *
 * Le point de reprise persisté vit dans `usePlaybackStore` (séparé).
 */

import { setAudioModeAsync, setIsAudioActiveAsync } from 'expo-audio';
import { create } from 'zustand';

import { CATEGORY_META, type AudioTrack } from '@/data/catalog';
import { createPlaybackEngine, type EngineStatus, type PlaybackEngine } from '@/lib/playback-engine';
import { usePlaybackStore } from '@/stores/playback-store';
import { useSettingsStore } from '@/stores/settings-store';

// Instance audio hors React (jamais dans le state).
let engine: PlaybackEngine | null = null;

/** Gain max du fond binaural (le fond reste un arrière-plan, jamais dominant). */
const BINAURAL_MAX_GAIN = 0.36;
/** Échelle UI 0–10 -> gain audio 0–1. */
const toBinauralGain = (value: number) => (Math.max(0, Math.min(10, value)) / 10) * BINAURAL_MAX_GAIN;

export type PlayerMode = 'hidden' | 'full' | 'mini';
export type SessionMode = 'ritual' | 'son';

export type PlayerState = {
  sessionTrackId: string | null;
  sessionMode: SessionMode | null;
  mode: PlayerMode;
  isPlaying: boolean;
  positionSec: number;
  durationSec: number;
  isLoaded: boolean;
  isBuffering: boolean;
  isFallback: boolean;
  isContinuous: boolean;
  binauralOn: boolean;
  /** Volume du fond binaural sur l'échelle UI 0–10. */
  binauralVolume: number;
  /** Incrémenté EXACTEMENT une fois à la fin de l'audio (orchestration dans GlobalPlayer). */
  finishTick: number;
  /** Rituel terminé alors que le lecteur était minimisé : le mini propose de continuer (anti-vol-de-focus). */
  pendingAfter: boolean;

  load: (track: AudioTrack, opts: { startAt?: number; sessionMode: SessionMode }) => Promise<void>;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  seekBy: (delta: number) => void;
  seekTo: (sec: number) => void;
  setBinaural: (on: boolean) => void;
  setBinauralVolume: (value: number) => void;
  expand: () => void;
  minimize: () => void;
  setMode: (mode: PlayerMode) => void;
  setPendingAfter: (value: boolean) => void;
  stop: () => void;

  _sync: (status: EngineStatus) => void;
  _onFinish: () => void;
};

export const usePlayerStore = create<PlayerState>((set, get) => ({
  sessionTrackId: null,
  sessionMode: null,
  mode: 'hidden',
  isPlaying: false,
  positionSec: 0,
  durationSec: 0,
  isLoaded: false,
  isBuffering: false,
  isFallback: false,
  isContinuous: false,
  binauralOn: false,
  binauralVolume: 5,
  finishTick: 0,
  pendingAfter: false,

  load: async (track, { startAt, sessionMode }) => {
    if (engine) {
      engine.setLockScreen(false);
      engine.release();
      engine = null;
    }
    const continuous = track.durationLabel === 'En continu';
    const estDuration = continuous ? 0 : Math.max(1, track.durationMin) * 60;
    set({
      sessionTrackId: track.id,
      sessionMode,
      mode: 'full',
      positionSec: startAt ?? 0,
      durationSec: estDuration,
      isLoaded: false,
      isBuffering: true,
      isContinuous: continuous,
      binauralOn: false,
      pendingAfter: false,
    });

    try {
      await setAudioModeAsync({
        playsInSilentMode: true,
        shouldPlayInBackground: true,
        interruptionMode: 'doNotMix',
      });
      await setIsAudioActiveAsync(true);
    } catch {
      // mode audio best-effort
    }

    engine = createPlaybackEngine(track, {
      startAt,
      continuous,
      onStatus: (s) => get()._sync(s),
      onFinish: () => get()._onFinish(),
    });

    const settings = useSettingsStore.getState();
    const wantBinaural = settings.binauralEnabled && !!track.binaural && !engine.isFallback;
    const volume = settings.binauralVolume ?? 5;
    set({ isFallback: engine.isFallback, binauralOn: wantBinaural, binauralVolume: volume });

    engine.setBinauralVolume(toBinauralGain(volume));
    engine.setLockScreen(true, {
      title: track.title,
      artist: CATEGORY_META[track.category].label,
    });
    if (wantBinaural) engine.setBinaural(true);
    engine.play();
    set({ isPlaying: true });
  },

  play: () => {
    engine?.play();
    set({ isPlaying: true });
  },
  pause: () => {
    engine?.pause();
    set({ isPlaying: false });
  },
  toggle: () => (get().isPlaying ? get().pause() : get().play()),

  seekBy: (delta) => {
    const { positionSec, durationSec, isContinuous } = get();
    const target = isContinuous
      ? Math.max(0, positionSec + delta)
      : Math.max(0, Math.min(durationSec, positionSec + delta));
    get().seekTo(target);
  },
  seekTo: (sec) => {
    engine?.seekTo(sec);
    set({ positionSec: sec });
  },

  setBinaural: (on) => {
    if (get().isFallback) return;
    engine?.setBinaural(on);
    set({ binauralOn: on });
    useSettingsStore.getState().setBinauralEnabled(on);
  },

  setBinauralVolume: (value) => {
    const v = Math.max(0, Math.min(10, value));
    engine?.setBinauralVolume(toBinauralGain(v));
    set({ binauralVolume: v });
    useSettingsStore.getState().setBinauralVolume(v);
  },

  expand: () => set({ mode: 'full' }),
  minimize: () => set({ mode: 'mini' }),
  setMode: (mode) => set({ mode }),
  setPendingAfter: (pendingAfter) => set({ pendingAfter }),

  stop: () => {
    if (engine) {
      engine.setLockScreen(false);
      engine.release();
      engine = null;
    }
    setIsAudioActiveAsync(false).catch(() => {});
    set({
      sessionTrackId: null,
      sessionMode: null,
      mode: 'hidden',
      isPlaying: false,
      positionSec: 0,
      durationSec: 0,
      isLoaded: false,
      isBuffering: false,
      isContinuous: false,
      binauralOn: false,
      pendingAfter: false,
    });
  },

  _sync: (status) =>
    set((s) => ({
      positionSec: status.currentTime,
      durationSec: status.duration > 0 ? status.duration : s.durationSec,
      isPlaying: status.playing,
      isLoaded: status.isLoaded,
      isBuffering: status.isBuffering,
    })),

  _onFinish: () => {
    usePlaybackStore.getState().clearResume();
    set((s) => ({ isPlaying: false, finishTick: s.finishTick + 1 }));
  },
}));
