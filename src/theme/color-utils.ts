/**
 * Utilitaires couleur du design system.
 */

/**
 * Applique une opacité à une couleur hex (#RGB ou #RRGGBB) et renvoie une
 * chaîne `rgba()`. Les couleurs déjà au format `rgba()`/`rgb()` ou nommées sont
 * renvoyées telles quelles (l'opacité n'est alors pas appliquée).
 *
 * Utilisé pour construire les dégradés des halos à partir des teintes brutes.
 */
export function withAlpha(color: string, alpha: number): string {
  const a = Math.max(0, Math.min(1, alpha));
  if (color.startsWith('#')) {
    let hex = color.slice(1);
    if (hex.length === 3) {
      hex = hex
        .split('')
        .map((c) => c + c)
        .join('');
    }
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }
  return color;
}

/**
 * Convertit une couleur TSV/HSV (teinte 0–360, saturation 0–1, valeur 0–1) en
 * `#RRGGBB`. Utilisé par le sélecteur de couleur « Personnaliser » du rituel.
 */
export function hsvToHex(h: number, s: number, v: number): string {
  const hh = ((h % 360) + 360) % 360;
  const c = v * s;
  const x = c * (1 - Math.abs(((hh / 60) % 2) - 1));
  const m = v - c;
  let r = 0;
  let g = 0;
  let b = 0;
  if (hh < 60) [r, g, b] = [c, x, 0];
  else if (hh < 120) [r, g, b] = [x, c, 0];
  else if (hh < 180) [r, g, b] = [0, c, x];
  else if (hh < 240) [r, g, b] = [0, x, c];
  else if (hh < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const to255 = (n: number) =>
    Math.round((n + m) * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${to255(r)}${to255(g)}${to255(b)}`;
}
