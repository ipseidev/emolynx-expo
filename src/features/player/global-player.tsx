/**
 * GlobalPlayer — overlay racine, TOUJOURS monté (frère du Stack).
 *
 * Seul point parent à la fois des tabs et du parcours : il porte l'instance
 * audio (via le store) à travers toute navigation. Il rend le lecteur plein
 * écran (mode 'full') ou le mini (mode 'mini'), observe la fin d'audio pour
 * enchaîner sur le rituel APRÈS (sans voler le focus si minimisé), et écrit la
 * reprise de façon throttlée.
 */

import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';

import { PlayerFull } from '@/features/player/player-full';
import { PlayerMini } from '@/features/player/player-mini';
import { usePlaybackStore, usePlayerStore } from '@/stores';

const RESUME_THROTTLE_MS = 7000;

export function GlobalPlayer() {
  const router = useRouter();
  const mode = usePlayerStore((s) => s.mode);
  const finishTick = usePlayerStore((s) => s.finishTick);
  const positionSec = usePlayerStore((s) => s.positionSec);
  const isPlaying = usePlayerStore((s) => s.isPlaying);

  const lastFinish = useRef(0);
  const lastResumeWrite = useRef(0);

  // Fin d'audio -> orchestration du rituel APRÈS.
  useEffect(() => {
    if (finishTick === 0 || finishTick === lastFinish.current) return;
    lastFinish.current = finishTick;
    const store = usePlayerStore.getState();
    // La reprise est déjà effacée dans player-store._onFinish (point unique de fin).

    if (store.sessionMode === 'ritual' && store.sessionTrackId) {
      if (store.mode === 'mini') {
        // Minimisé : ne pas faire surgir le rituel sans contexte — proposer de continuer.
        store.setPendingAfter(true);
      } else {
        store.setMode('hidden');
        router.push({ pathname: '/session', params: { trackId: store.sessionTrackId, stage: 'after' } });
      }
    } else {
      // Son (lecture continue, ne devrait pas finir) : ranger proprement.
      store.stop();
    }
  }, [finishTick, router]);

  // Reprise throttlée pendant la lecture (rituel non-continu uniquement).
  useEffect(() => {
    const st = usePlayerStore.getState();
    if (st.sessionMode !== 'ritual' || st.isContinuous || !st.sessionTrackId || st.durationSec <= 0) return;
    if (!st.isPlaying) return;
    const now = Date.now();
    if (now - lastResumeWrite.current < RESUME_THROTTLE_MS) return;
    lastResumeWrite.current = now;
    usePlaybackStore.getState().setResume({
      trackId: st.sessionTrackId,
      positionSec: st.positionSec,
      durationSec: st.durationSec,
    });
  }, [positionSec]);

  // Reprise forcée à la pause / au minimize.
  useEffect(() => {
    const st = usePlayerStore.getState();
    if (st.sessionMode !== 'ritual' || st.isContinuous || !st.sessionTrackId || st.durationSec <= 0) return;
    if (st.isPlaying && st.mode !== 'mini') return; // seulement pause OU minimize
    lastResumeWrite.current = Date.now();
    usePlaybackStore.getState().setResume({
      trackId: st.sessionTrackId,
      positionSec: st.positionSec,
      durationSec: st.durationSec,
    });
  }, [isPlaying, mode]);

  const expand = () => usePlayerStore.getState().expand();
  const closeMini = () => usePlayerStore.getState().stop();
  const continueAfter = () => {
    const store = usePlayerStore.getState();
    if (!store.sessionTrackId) return;
    store.setPendingAfter(false);
    store.setMode('hidden');
    router.push({ pathname: '/session', params: { trackId: store.sessionTrackId, stage: 'after' } });
  };

  if (mode === 'full') return <PlayerFull />;
  if (mode === 'mini') return <PlayerMini onExpand={expand} onContinue={continueAfter} onClose={closeMini} />;
  return null;
}
