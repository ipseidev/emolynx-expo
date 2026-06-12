/**
 * Salutation, moment de la journée & horloge — dérivés de l'HEURE uniquement.
 *
 * PROJECT_SPEC §B1 : le libellé contextuel vient de l'heure, jamais du planning
 * réel de la personne (qu'on ne connaît pas — détecter sans surveiller).
 */

export type Moment = 'matin' | 'apresmidi' | 'soir' | 'nuit';

export function getMoment(date: Date = new Date()): Moment {
  const h = date.getHours();
  if (h >= 5 && h < 12) return 'matin';
  if (h >= 12 && h < 18) return 'apresmidi';
  if (h >= 18 && h < 23) return 'soir';
  return 'nuit';
}

export function getGreeting(date: Date = new Date()): string {
  switch (getMoment(date)) {
    case 'matin':
      return 'Bonjour';
    case 'apresmidi':
      return 'Bon après-midi';
    case 'soir':
      return 'Bonsoir';
    case 'nuit':
      return 'Bonne nuit';
  }
}

/** Libellé doux du moment (kicker), ex. « nuit douce ». */
export function getMomentLabel(date: Date = new Date()): string {
  switch (getMoment(date)) {
    case 'matin':
      return 'matin clair';
    case 'apresmidi':
      return 'après-midi';
    case 'soir':
      return 'soir doux';
    case 'nuit':
      return 'nuit douce';
  }
}

/** Tournure pour « Suggestion … » : « du soir », « de l'après-midi »… */
export function getMomentPhrase(date: Date = new Date()): string {
  switch (getMoment(date)) {
    case 'matin':
      return 'du matin';
    case 'apresmidi':
      return 'de l’après-midi';
    case 'soir':
      return 'du soir';
    case 'nuit':
      return 'de la nuit';
  }
}

/** Heure formatée façon « 23H47 ». */
export function formatClock(date: Date = new Date()): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${hh}H${mm}`;
}
