/**
 * SOS — les 4 outils guidés (§6 G). Ocre-refuge, hors logique RITUAL.
 * Aucune donnée individuelle n'est enregistrée (seul un agrégat anonyme côté
 * serveur comptera le volume global — backend, hors V1).
 */

import type { IconName } from '@/components/ui';

export type SosToolId = 'respiration-carree' | 'coherence' | '54321' | 'decharge';

/** Une phase de respiration. `from`/`to` = échelle 0..1 du cercle (et progression du point sur le carré). */
export type BreathPhase = { label: string; seconds: number; from: number; to: number };

export type SosToolConfig =
  | { kind: 'breath'; variant: 'square' | 'circle'; guidance: string; phases: BreathPhase[] }
  | { kind: 'steps'; steps: { kicker: string; title: string; body: string }[] };

export type SosTool = {
  id: SosToolId;
  title: string;
  meta: string;
  subtitle: string;
  icon: IconName;
  config: SosToolConfig;
};

export const SOS_TOOL_ORDER: SosToolId[] = ['respiration-carree', 'coherence', '54321', 'decharge'];

export const SOS_TOOLS: Record<SosToolId, SosTool> = {
  'respiration-carree': {
    id: 'respiration-carree',
    title: 'Respiration carrée',
    meta: '4 temps · 2-3 min',
    subtitle: 'pour le souffle',
    icon: 'square',
    config: {
      kind: 'breath',
      variant: 'square',
      guidance: 'Suis le point. Laisse ton souffle épouser le carré.',
      phases: [
        { label: 'Inspire', seconds: 4, from: 0.6, to: 1 },
        { label: 'Retiens', seconds: 4, from: 1, to: 1 },
        { label: 'Expire', seconds: 4, from: 1, to: 0.6 },
        { label: 'Retiens', seconds: 4, from: 0.6, to: 0.6 },
      ],
    },
  },
  coherence: {
    id: 'coherence',
    title: 'Cohérence cardiaque',
    meta: '5 min · guidée',
    subtitle: 'rythme régulier, voix douce',
    icon: 'activity',
    config: {
      kind: 'breath',
      variant: 'circle',
      guidance: 'Inspire quand le cercle grandit, expire quand il se referme.',
      phases: [
        { label: 'Inspire', seconds: 5, from: 0.55, to: 1 },
        { label: 'Expire', seconds: 5, from: 1, to: 0.55 },
      ],
    },
  },
  '54321': {
    id: '54321',
    title: '5-4-3-2-1',
    meta: 'ancrage par les sens',
    subtitle: 'revenir dans le corps',
    icon: 'eye',
    config: {
      kind: 'steps',
      steps: [
        { kicker: '5 · Vois', title: 'Cinq choses que tu vois.', body: 'Regarde autour de toi et nomme-les, une à une, sans te presser.' },
        { kicker: '4 · Entends', title: 'Quatre sons.', body: 'Tends l’oreille. Les proches, puis les lointains.' },
        { kicker: '3 · Touche', title: 'Trois textures.', body: 'Pose ta main. Le tissu, l’air, une surface.' },
        { kicker: '2 · Sens', title: 'Deux odeurs.', body: 'Respire. Ce qui est là, même discret.' },
        { kicker: '1 · Goûte', title: 'Un goût.', body: 'Dans ta bouche, ou simplement un souvenir de goût.' },
      ],
    },
  },
  decharge: {
    id: 'decharge',
    title: 'Décharge corporelle',
    meta: '2-4 min',
    subtitle: 'bouger pour relâcher',
    icon: 'wind',
    config: {
      kind: 'steps',
      steps: [
        { kicker: '1 · Mains', title: 'Secoue tes mains.', body: 'Comme pour les sécher. Une vingtaine de secondes, sans réfléchir.' },
        { kicker: '2 · Épaules', title: 'Roule les épaules.', body: 'Lentement, vers l’arrière, plusieurs fois.' },
        { kicker: '3 · Étirement', title: 'Étire-toi vers le haut.', body: 'Grandis-toi… puis relâche tout d’un coup.' },
        { kicker: '4 · Souffle', title: 'Souffle par la bouche.', body: 'Deux ou trois fois, fort. Laisse sortir ce qui pèse.' },
        { kicker: '5 · Pause', title: 'Repose-toi.', body: 'Bras le long du corps, épaules basses. Sens la différence.' },
      ],
    },
  },
};
