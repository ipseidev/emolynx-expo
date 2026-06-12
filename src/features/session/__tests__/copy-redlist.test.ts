/**
 * Garde-fou §12 : aucune chaîne visible ne contient de vocabulaire « red-list ».
 * On scanne les fichiers porteurs de copys (commentaires retirés, car nos
 * commentaires citent volontairement ces mots pour expliquer la règle).
 */

import { readdirSync, readFileSync, statSync } from 'fs';
import { join } from 'path';

const SRC = join(__dirname, '..', '..', '..'); // .../src

const RED_WORDS = ['score', 'performance', 'objectif', 'streak', 'optimis'];
const RED_PHRASES = ['prends soin de toi', 'fais une pause'];

function stripComments(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, ' ') // blocs /* */ et /** */
    .replace(/(^|[^:])\/\/.*$/gm, '$1'); // lignes // (sans casser http://)
}

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    if (entry === '__tests__') continue; // ne pas se scanner soi-même
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (/\.(ts|tsx)$/.test(entry)) out.push(full);
  }
  return out;
}

const FILES = [
  ...walk(join(SRC, 'app')),
  ...walk(join(SRC, 'features')),
  join(SRC, 'lib', 'ritual-options.ts'),
  join(SRC, 'lib', 'greeting.ts'),
  join(SRC, 'data', 'catalog.ts'),
];

describe('copys — vocabulaire red-list (§2.4 / §12)', () => {
  it('aucun mot ni impératif culpabilisant interdit dans les copys', () => {
    const violations: string[] = [];
    for (const file of FILES) {
      const text = stripComments(readFileSync(file, 'utf8')).toLowerCase();
      for (const w of RED_WORDS) {
        if (new RegExp(`\\b${w}`, 'i').test(text)) violations.push(`${file} :: ${w}`);
      }
      for (const p of RED_PHRASES) {
        if (text.includes(p)) violations.push(`${file} :: "${p}"`);
      }
    }
    expect(violations).toEqual([]);
  });
});
