/**
 * Machine d'étapes du parcours de séance.
 *
 * Le modal (session) n'héberge QUE les rituels (le lecteur est un overlay
 * racine). Une instance de modal = UNE phase : « before » (push initial) ou
 * « after » (push à la fin de l'audio). Pas de phase « player » ici.
 */

import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';

import { getTrackById } from '@/data/catalog';
import { usePlayerStore, useRitualStore } from '@/stores';

const LETTERS = ['R', 'I', 'T', 'U', 'A', 'L'] as const;
export type RitualLetter = (typeof LETTERS)[number];
export type SessionPhase = 'before' | 'after';

/** Props communes à chaque écran d'étape du rituel. */
export type StepScreenProps = {
  direction: 'forward' | 'back';
  onNext: () => void;
};

export function useSessionFlow(params: { trackId: string; stage?: string }) {
  const router = useRouter();
  const phase: SessionPhase = params.stage === 'after' ? 'after' : 'before';

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');

  const begin = useRitualStore((s) => s.begin);
  const initAfter = useRitualStore((s) => s.initAfterFromBefore);
  const reset = useRitualStore((s) => s.reset);

  const track = getTrackById(params.trackId);

  useEffect(() => {
    if (phase === 'before') begin(params.trackId);
    else initAfter();
    // init une seule fois par montage
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const total = LETTERS.length;
  const isLast = index === total - 1;
  const letter = LETTERS[index];

  const startAudio = useCallback(() => {
    if (track) usePlayerStore.getState().load(track, { sessionMode: 'ritual' });
    router.dismissAll();
  }, [track, router]);

  const finishRitual = useCallback(() => {
    usePlayerStore.getState().stop();
    router.replace({ pathname: '/session/closing', params: { trackId: params.trackId } });
  }, [router, params.trackId]);

  const next = useCallback(() => {
    if (!isLast) {
      setDirection('forward');
      setIndex((i) => i + 1);
      return;
    }
    if (phase === 'before') startAudio();
    else finishRitual();
  }, [isLast, phase, startAudio, finishRitual]);

  const prev = useCallback(() => {
    if (index > 0) {
      setDirection('back');
      setIndex((i) => i - 1);
    }
  }, [index]);

  const abandon = useCallback(() => {
    Alert.alert('Quitter la séance ?', 'Ce que tu as commencé ne sera pas enregistré.', [
      { text: 'Continuer la séance', style: 'cancel' },
      {
        text: 'Quitter',
        style: 'destructive',
        onPress: () => {
          reset();
          usePlayerStore.getState().stop();
          router.dismissAll();
        },
      },
    ]);
  }, [reset, router]);

  const onBack = useCallback(() => {
    if (index > 0) prev();
    else abandon();
  }, [index, prev, abandon]);

  return { phase, index, total, letter, isLast, direction, track, next, skip: next, onBack };
}
