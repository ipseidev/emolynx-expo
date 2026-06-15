import { buildRitualPayload } from '@/lib/session-payload';
import type { RitualAfter, RitualBefore } from '@/lib/ritual-options';

const before: RitualBefore = {
  states: { stresse: 7, fatigue: 4 },
  stateOtherFlag: true,
  breath: ['rapide', 'superficielle'],
  colorId: 'bleu',
  placeId: 'mer',
  placeOtherFlag: true,
  resource: ['calme', 'confiance'],
  resourceOtherFlag: true,
};

const after: RitualAfter = {
  states: { stresse: 3, fatigue: 2 },
  breath: 'plus-lente',
  seen: ['couleur', 'sensation'],
  resource: ['lacher-prise'],
  resourceOtherFlag: false,
};

describe('buildRitualPayload — garde-fou anti-fuite (§8.1 / §12)', () => {
  it('produit des états structurés (ids + intensités avant/après)', () => {
    const p = buildRitualPayload(before, after);
    expect(p.states).toEqual([
      { id: 'stresse', before: 7, after: 3 },
      { id: 'fatigue', before: 4, after: 2 },
    ]);
  });

  it('sérialise les ressources en TABLEAUX d’ids (sélection multiple avant/après)', () => {
    const p = buildRitualPayload(before, after);
    expect(p.resourceBefore).toEqual(['calme', 'confiance']);
    expect(p.resourceAfter).toEqual(['lacher-prise']);
  });

  it('réduit « Autre » à des FLAGS booléens (jamais de texte)', () => {
    const p = buildRitualPayload(before, after);
    expect(typeof p.flags.stateOther).toBe('boolean');
    expect(typeof p.flags.placeOther).toBe('boolean');
    expect(typeof p.flags.resourceOther).toBe('boolean');
    expect(p.flags).toEqual({ stateOther: true, placeOther: true, resourceOther: true });
  });

  it('verrouille la forme du payload : aucune clé pouvant porter du texte libre', () => {
    const allowed = [
      'breathAfter',
      'breathBefore',
      'colorId',
      'flags',
      'placeId',
      'resourceAfter',
      'resourceBefore',
      'seenAfter',
      'states',
    ];
    expect(Object.keys(buildRitualPayload(before, after)).sort()).toEqual(allowed);
  });

  it('ne sérialise aucune chaîne de saisie libre', () => {
    // Le payload ne référence que des ids/flags connus : aucun texte arbitraire.
    const serialized = JSON.stringify(buildRitualPayload(before, after));
    expect(serialized).not.toMatch(/secret|journal|j'ai écrit|note perso/i);
  });
});
