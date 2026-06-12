/**
 * Recommandation simple (V1, sans IA — §7.2).
 *
 * Tri/sélection des audios existants selon le moment de la journée (et, plus
 * tard, l'historique d'écoute + l'état/ressource du rituel). C'est du tri, pas
 * de la génération.
 */

import { CATALOG, type AudioTrack } from '@/data/catalog';
import { getMoment, type Moment } from '@/lib/greeting';

/**
 * Liste ordonnée d'audios suggérés pour un moment donné. Le 1ᵉʳ est la
 * suggestion principale ; les suivants alimentent le bouton « autre suggestion ».
 */
export function suggestionCandidates(
  moment: Moment = getMoment(),
  excludeIds: string[] = [],
): AudioTrack[] {
  const pool = CATALOG.filter(
    (t) => (t.category === 'court' || t.category === 'long') && !excludeIds.includes(t.id),
  );
  const matching = pool.filter((t) => t.moments?.includes(moment));
  const list = matching.length > 0 ? matching : pool.filter((t) => t.category === 'court');

  // Ordre calme et stable : les courts d'abord, puis par durée croissante.
  return [...list].sort((a, b) => {
    if (a.category !== b.category) return a.category === 'court' ? -1 : 1;
    return a.durationMin - b.durationMin;
  });
}
