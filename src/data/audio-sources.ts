/**
 * Sources audio de DÉVELOPPEMENT (placeholders) — __DEV__ uniquement.
 *
 * On n'a pas encore les vrais fichiers pré-produits. Stratégie :
 * - La PLUPART des audios n'ont PAS de source ici -> moteur de repli (timer),
 *   ce qui rend le parcours complet (rituel -> lecteur -> rituel -> clôture)
 *   testable EN QUELQUES SECONDES, hors ligne, sans dépendre d'un host externe.
 * - Quelques pistes pointent vers de vrais MP3 stables pour vérifier la
 *   lecture réelle + l'arrière-plan + les contrôles écran verrouillé.
 *
 * À REMPLACER par les vrais assets CDN du backend. Ces URLs ne partent jamais
 * en prod (resolveSource les ignore hors __DEV__).
 */

// Pistes longues et stables, communément utilisées pour les tests audio RN.
const SOUNDHELIX = (n: number) => `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${n}.mp3`;

/** Map trackId -> URL de voix (dev). Les ids absents -> moteur de repli (timer). */
export const DEV_AUDIO_SOURCES: Record<string, string> = {
  // Deux pistes mappées pour valider la VRAIE lecture (background + lock-screen).
  'court-decrocher-stress': SOUNDHELIX(1),
  'long-rumination': SOUNDHELIX(2),
  // Sons en continu : une vraie source pour entendre la boucle.
  'son-pluie': SOUNDHELIX(3),
  'son-binaural-calme': SOUNDHELIX(4),
};

/** Piste binaurale de dev (mixée sous la voix). */
export const BINAURAL_SOURCE_DEV: string = SOUNDHELIX(9);

/**
 * En dev, le moteur de repli (timer) plafonne la durée à cette valeur (s) pour
 * que le parcours se termine vite. En prod, la durée réelle de la piste est utilisée.
 */
export const DEV_TIMER_MAX = 30;
