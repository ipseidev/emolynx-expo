/**
 * Moteur de lecture — abstraction unique derrière laquelle l'UI ignore si on
 * joue un vrai audio (expo-audio) ou un repli par timer.
 *
 * Parité dev/prod garantie : même `EngineStatus`, `onFinish` émis EXACTEMENT une
 * fois, nettoyage au release(). Le parcours se termine TOUJOURS, même sans asset.
 *
 * L'objet AudioPlayer (SharedObject mutable) vit DANS le moteur (hors React/hors
 * state Zustand) — exigence de reactCompiler.
 */

import { type AudioPlayer, createAudioPlayer } from 'expo-audio';

import { DEV_TIMER_MAX } from '@/data/audio-sources';
import type { AudioTrack } from '@/data/catalog';
import { resolveBinaural, resolveSource, type AudioSource } from '@/lib/audio-source';

export type EngineStatus = {
  currentTime: number;
  /** 0 si inconnu / lecture continue (sans fin). */
  duration: number;
  playing: boolean;
  isLoaded: boolean;
  isBuffering: boolean;
};

export type EngineMetadata = { title?: string; artist?: string };

export type EngineOptions = {
  startAt?: number;
  /** Lecture continue (sons) : pas de fin naturelle, pas de onFinish. */
  continuous: boolean;
  onStatus: (status: EngineStatus) => void;
  onFinish: () => void;
};

export interface PlaybackEngine {
  readonly isFallback: boolean;
  play(): void;
  pause(): void;
  /** Position ABSOLUE (clampée). */
  seekTo(sec: number): void;
  setBinaural(on: boolean): void;
  /** Volume du fond binaural (gain 0–1). Mémorisé même si le fond est éteint. */
  setBinauralVolume(gain: number): void;
  setLockScreen(active: boolean, metadata?: EngineMetadata): void;
  release(): void;
}

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

class ExpoAudioEngine implements PlaybackEngine {
  readonly isFallback = false;
  private voice: AudioPlayer;
  private binaural: AudioPlayer | null = null;
  private readonly binauralSource: AudioSource | null;
  /** Gain du fond binaural (0–1), appliqué à la création et au réglage live. */
  private binauralGain = 0.18;
  private sub: { remove(): void } | null = null;
  private finished = false;
  private sought = false;

  constructor(track: AudioTrack, source: AudioSource, private opts: EngineOptions) {
    this.binauralSource = resolveBinaural(track);
    this.voice = createAudioPlayer(source, { updateInterval: 500 });
    this.voice.loop = opts.continuous;

    this.sub = this.voice.addListener('playbackStatusUpdate', (status) => {
      if (!this.sought && opts.startAt && opts.startAt > 0 && status.isLoaded) {
        this.sought = true;
        this.voice.seekTo(opts.startAt);
      }
      opts.onStatus({
        currentTime: status.currentTime ?? 0,
        duration: status.duration ?? 0,
        playing: status.playing ?? false,
        isLoaded: status.isLoaded ?? false,
        isBuffering: status.isBuffering ?? false,
      });
      if (!opts.continuous && status.didJustFinish && !this.finished) {
        this.finished = true;
        // La voix est terminée : couper le fond binaural (sinon il boucle jusqu'au stop).
        this.binaural?.pause();
        opts.onFinish();
      }
    });
  }

  play() {
    this.voice.play();
    this.binaural?.play();
  }

  pause() {
    this.voice.pause();
    this.binaural?.pause();
  }

  seekTo(sec: number) {
    const d = this.voice.duration || 0;
    this.voice.seekTo(d > 0 ? clamp(sec, 0, d) : Math.max(0, sec));
  }

  setBinaural(on: boolean) {
    if (on) {
      if (!this.binauralSource) return;
      if (!this.binaural) {
        this.binaural = createAudioPlayer(this.binauralSource, { updateInterval: 1000 });
        this.binaural.loop = true;
        this.binaural.volume = this.binauralGain;
      }
      this.binaural.play();
    } else {
      this.binaural?.pause();
    }
  }

  setBinauralVolume(gain: number) {
    this.binauralGain = clamp(gain, 0, 1);
    if (this.binaural) this.binaural.volume = this.binauralGain;
  }

  setLockScreen(active: boolean, metadata?: EngineMetadata) {
    this.voice.setActiveForLockScreen(active, metadata);
  }

  release() {
    this.sub?.remove();
    this.sub = null;
    this.binaural?.release();
    this.binaural = null;
    this.voice.release();
  }
}

class FallbackTimerEngine implements PlaybackEngine {
  readonly isFallback = true;
  private timer: ReturnType<typeof setInterval> | null = null;
  private position: number;
  private readonly duration: number;
  private playing = false;
  private finished = false;

  constructor(track: AudioTrack, private opts: EngineOptions) {
    const real = Math.max(1, track.durationMin) * 60;
    this.duration = opts.continuous
      ? Number.POSITIVE_INFINITY
      : __DEV__
        ? Math.min(DEV_TIMER_MAX, real)
        : real;
    this.position = opts.startAt ? Math.min(opts.startAt, this.duration) : 0;
    this.emit();
  }

  private emit() {
    this.opts.onStatus({
      currentTime: this.position,
      duration: this.opts.continuous ? 0 : this.duration,
      playing: this.playing,
      isLoaded: true,
      isBuffering: false,
    });
  }

  private tick = () => {
    this.position += 0.5;
    if (!this.opts.continuous && this.position >= this.duration) {
      this.position = this.duration;
      this.playing = false;
      this.stopTimer();
      this.emit();
      if (!this.finished) {
        this.finished = true;
        this.opts.onFinish();
      }
      return;
    }
    this.emit();
  };

  private startTimer() {
    if (!this.timer) this.timer = setInterval(this.tick, 500);
  }

  private stopTimer() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  play() {
    this.playing = true;
    this.startTimer();
    this.emit();
  }

  pause() {
    this.playing = false;
    this.stopTimer();
    this.emit();
  }

  seekTo(sec: number) {
    this.position = this.opts.continuous ? Math.max(0, sec) : clamp(sec, 0, this.duration);
    this.emit();
  }

  setBinaural() {
    /* pas de binaural en mode repli */
  }

  setBinauralVolume() {
    /* pas de binaural en mode repli */
  }

  setLockScreen() {
    /* pas de contrôles écran verrouillé en mode repli */
  }

  release() {
    this.stopTimer();
  }
}

export function createPlaybackEngine(track: AudioTrack, opts: EngineOptions): PlaybackEngine {
  const source = resolveSource(track);
  if (source == null) return new FallbackTimerEngine(track, opts);
  return new ExpoAudioEngine(track, source, opts);
}
