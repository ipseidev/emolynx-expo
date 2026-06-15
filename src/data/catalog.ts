/**
 * Catalogue audio — seed local.
 *
 * Tous les audios sont PRÉ-PRODUITS (aucune génération en V1 — §7). Les
 * métadonnées riches (theme/resource/moments/tags) servent à la recommandation
 * simple (tri, pas de génération — §7.2/§7.3). Sera remplacé par l'API backend.
 */

import type { AudioSource } from '@/lib/audio-source';
import type { Moment } from '@/lib/greeting';

export type AudioCategory = 'court' | 'long' | 'programme' | 'son';

/** Sous-catégorie d'un « son » (sert de filtre dans la catégorie Sons). */
export type SonKind = 'nature' | 'binaural' | 'sonotherapie';

export type AudioTrack = {
  id: string;
  title: string;
  category: AudioCategory;
  /** Durée représentative en minutes (pour le tri / l'affichage). */
  durationMin: number;
  /** Libellé de durée si une plage est plus juste (ex. « 40–45 min », « En continu »). */
  durationLabel?: string;
  /** Format éditorial (« Hypnose brève », « Relaxation guidée », « Son continu »…). */
  format: string;
  /** Posture suggérée (métadonnée fiche). */
  posture?: string;
  description: string;
  /** Thèmes pour le matching (stress, surcharge, sommeil, récupération, confiance…). */
  theme: string[];
  /** Sous-catégorie d'un « son » (nature / binaural / sonothérapie). */
  sonKind?: SonKind;
  /** Ressources renforcées (calme, confiance, lâcher-prise…). */
  resource?: string[];
  /** Moments de la journée où l'audio est le plus pertinent. */
  moments?: Moment[];
  /** Propose un fond binaural optionnel (drapeau d'AFFICHAGE du toggle). */
  binaural?: boolean;
  /** Source de la voix (URL/asset). Vient du backend ; null -> moteur de repli (timer). */
  source?: AudioSource;
  /** Source de la piste binaurale (mixée sous la voix). */
  binauralSource?: AudioSource;
  /** Préparé pour le téléchargement hors ligne (non implémenté en V1). */
  downloadable?: boolean;
};

export const CATEGORY_META: Record<
  AudioCategory,
  { label: string; tagline: string; explore: string }
> = {
  court: { label: 'Audios courts', tagline: 'Pour souffler, dans ta journée.', explore: '8–15 min' },
  // Séances longues « sur mesure » : construites après le questionnaire (briques RITUAL).
  long: { label: 'Audios longs personnalisés', tagline: 'Construits à partir de tes réponses.', explore: '40–45 min' },
  programme: { label: 'Programmes', tagline: 'Une séquence sur 7 jours.', explore: '1 audio / jour' },
  son: { label: 'Sons', tagline: 'Nature, binaural, sonothérapie.', explore: 'En continu' },
};

export const CATALOG: AudioTrack[] = [
  {
    id: 'court-decrocher-stress',
    title: 'Décrocher du stress',
    category: 'court',
    durationMin: 12,
    format: 'Hypnose brève',
    posture: 'Assis ou allongé',
    description: 'Une courte séance pour faire baisser d’un cran ce qui pèse, idéalement après le travail.',
    theme: ['stress'],
    resource: ['calme', 'lacher-prise'],
    moments: ['apresmidi', 'soir'],
    binaural: true,
  },
  {
    id: 'court-relacher-journee',
    title: 'Relâcher la journée',
    category: 'court',
    durationMin: 14,
    format: 'Relaxation guidée',
    posture: 'Allongé',
    description: 'Déposer ce que la journée a laissé, doucement, avant de passer à autre chose.',
    theme: ['stress', 'recuperation'],
    resource: ['lacher-prise'],
    moments: ['soir', 'nuit'],
    binaural: true,
  },
  {
    id: 'court-apaiser-surcharge',
    title: 'Apaiser la surcharge',
    category: 'court',
    durationMin: 11,
    format: 'Hypnose brève',
    posture: 'Assis',
    description: 'Quand tout arrive en même temps : revenir à un rythme tenable.',
    theme: ['surcharge'],
    resource: ['calme'],
    moments: ['matin', 'apresmidi'],
  },
  {
    id: 'court-recuperer',
    title: 'Récupérer un peu',
    category: 'court',
    durationMin: 10,
    format: 'Relaxation',
    posture: 'Assis ou allongé',
    description: 'Une pause courte pour retrouver un peu d’énergie au creux de la journée.',
    theme: ['recuperation', 'fatigue'],
    resource: ['calme'],
    moments: ['apresmidi'],
  },
  {
    id: 'court-sommeil-leger',
    title: 'Sommeil léger',
    category: 'court',
    durationMin: 15,
    format: 'Hypnose',
    posture: 'Allongé',
    description: 'Accompagner l’endormissement, sans forcer, en relâchant le corps.',
    theme: ['sommeil'],
    resource: ['lacher-prise'],
    moments: ['nuit'],
    binaural: true,
  },
  {
    id: 'court-matin-doux',
    title: 'Un matin doux',
    category: 'court',
    durationMin: 9,
    format: 'Respiration guidée',
    posture: 'Assis',
    description: 'Commencer la journée en douceur, à ton rythme.',
    theme: ['confiance', 'recuperation'],
    resource: ['confiance', 'calme'],
    moments: ['matin'],
  },
  {
    id: 'long-rumination',
    title: 'Sortir de la rumination',
    category: 'long',
    durationMin: 42,
    durationLabel: '40–45 min',
    format: 'Séance profonde',
    posture: 'Allongé',
    description: 'Une séance longue pour dénouer les pensées qui tournent et retrouver de l’espace.',
    theme: ['stress', 'surcharge'],
    resource: ['lacher-prise', 'calme'],
    moments: ['soir', 'nuit'],
    binaural: true,
  },
  {
    id: 'long-sommeil-profond',
    title: 'Vers un sommeil profond',
    category: 'long',
    durationMin: 45,
    durationLabel: '40–45 min',
    format: 'Séance profonde',
    posture: 'Allongé',
    description: 'Un long apaisement pour glisser vers un sommeil réparateur.',
    theme: ['sommeil'],
    resource: ['calme', 'lacher-prise'],
    moments: ['nuit'],
    binaural: true,
  },
  {
    id: 'prog-7j-stress',
    title: '7 jours pour apaiser le stress',
    category: 'programme',
    durationMin: 18,
    durationLabel: '1 audio / jour',
    format: 'Programme · 7 jours',
    description: 'Une séquence fixe, un audio par jour, pour installer le calme dans la durée.',
    theme: ['stress'],
    resource: ['calme', 'confiance'],
  },
  {
    id: 'son-pluie',
    title: 'Pluie fine',
    category: 'son',
    sonKind: 'nature',
    durationMin: 60,
    durationLabel: 'En continu',
    format: 'Son nature',
    description: 'Une pluie douce et régulière, à laisser tourner aussi longtemps que tu veux.',
    theme: ['sommeil', 'recuperation'],
  },
  {
    id: 'son-vent-arbres',
    title: 'Vent dans les arbres',
    category: 'son',
    sonKind: 'nature',
    durationMin: 60,
    durationLabel: 'En continu',
    format: 'Son nature',
    description: 'Le souffle léger du vent dans les feuilles, pour poser le mental.',
    theme: ['recuperation'],
  },
  {
    id: 'son-binaural-calme',
    title: 'Vague binaurale',
    category: 'son',
    sonKind: 'binaural',
    durationMin: 60,
    durationLabel: 'En continu',
    format: 'Musique binaurale',
    description: 'Une nappe binaurale pour t’envelopper et te laisser porter.',
    theme: ['stress', 'sommeil'],
    binaural: true,
  },
  {
    id: 'son-bols',
    title: 'Bols chantants',
    category: 'son',
    sonKind: 'sonotherapie',
    durationMin: 60,
    durationLabel: 'En continu',
    format: 'Sonothérapie',
    description: 'Les résonances longues de bols tibétains, pour laisser le corps se détendre.',
    theme: ['recuperation'],
  },
  {
    id: 'son-carillon',
    title: 'Carillon cristallin',
    category: 'son',
    sonKind: 'sonotherapie',
    durationMin: 60,
    durationLabel: 'En continu',
    format: 'Sonothérapie',
    description: 'Des timbres clairs et espacés, comme une respiration sonore.',
    theme: ['sommeil'],
  },
];

/** Libellés FR des thèmes (filtres de catégorie). */
export const THEME_LABELS: Record<string, string> = {
  stress: 'Stress',
  surcharge: 'Surcharge',
  sommeil: 'Sommeil',
  recuperation: 'Récupération',
  fatigue: 'Fatigue',
  confiance: 'Confiance',
};

/** Sous-catégories de la catégorie Sons (ordre d'affichage + libellés). */
export const SON_KINDS: { id: SonKind; label: string }[] = [
  { id: 'nature', label: 'Sons de la nature' },
  { id: 'binaural', label: 'Musiques binaurales' },
  { id: 'sonotherapie', label: 'Sonothérapie' },
];

/** Sous-catégories Sons effectivement présentes au catalogue (ordre canonique). */
export function sonKindsInCatalog(): { id: SonKind; label: string }[] {
  const present = new Set(CATALOG.filter((t) => t.category === 'son' && t.sonKind).map((t) => t.sonKind));
  return SON_KINDS.filter((k) => present.has(k.id));
}

export function getTrackById(id: string): AudioTrack | undefined {
  return CATALOG.find((t) => t.id === id);
}

export function countByCategory(category: AudioCategory): number {
  return CATALOG.filter((t) => t.category === category).length;
}

export function tracksByCategory(category: AudioCategory): AudioTrack[] {
  return CATALOG.filter((t) => t.category === category);
}

/** Thèmes présents dans une catégorie (pour les filtres chips). */
export function themesInCategory(category: AudioCategory): string[] {
  const set = new Set<string>();
  for (const t of CATALOG) {
    if (t.category === category) t.theme.forEach((th) => set.add(th));
  }
  return [...set];
}

/** Texte de durée prêt à afficher. */
export function durationText(track: AudioTrack): string {
  return track.durationLabel ?? `${track.durationMin} min`;
}
