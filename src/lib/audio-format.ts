/**
 * Formatage du temps de lecture (m:ss).
 */

function clampSeconds(sec: number): number {
  return Number.isFinite(sec) && sec > 0 ? Math.floor(sec) : 0;
}

/** « 3:07 ». */
export function formatTime(sec: number): string {
  const s = clampSeconds(sec);
  const mm = Math.floor(s / 60);
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

/** Temps restant « -2:53 ». */
export function formatRemaining(position: number, duration: number): string {
  const remaining = Math.max(0, clampSeconds(duration) - clampSeconds(position));
  return `-${formatTime(remaining)}`;
}
