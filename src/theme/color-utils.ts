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
