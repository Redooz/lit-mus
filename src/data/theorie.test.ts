import { describe, expect, it } from 'vitest';
import { REPERTOIRE } from './repertoire';
import {
  FICHES_COURANTS,
  FICHES_EPOQUES,
  FICHES_THEORIE,
  FICHE_BY_ID,
  NOTIONS_TRANSVERSALES,
} from './theorie';

describe('Fiches de théorie', () => {
  it('couvre les cinq époques, les six courants et les six notions transversales', () => {
    expect(FICHES_EPOQUES).toHaveLength(5);
    expect(FICHES_COURANTS).toHaveLength(6);
    expect(NOTIONS_TRANSVERSALES).toHaveLength(6);
    expect(FICHES_THEORIE).toHaveLength(17);
    expect(new Set(FICHES_THEORIE.map((fiche) => fiche.id)).size).toBe(17);
  });

  it('structure chaque fiche pour la révision', () => {
    for (const fiche of FICHES_THEORIE) {
      expect(fiche.contexte.length).toBeGreaterThan(40);
      expect(fiche.esthetique.length).toBeGreaterThanOrEqual(2);
      expect(fiche.autresArts.length).toBeGreaterThan(20);
      expect(fiche.comparaisons.length).toBeGreaterThanOrEqual(1);
      expect(fiche.exemples.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('rattache chaque courant à son époque', () => {
    for (const courant of FICHES_COURANTS) {
      const parent = FICHE_BY_ID[courant.parentId ?? ''];
      expect(parent?.type).toBe('epoque');
      expect(parent?.epoque).toBe(courant.epoque);
    }
  });

  it('cite des compositeurs du répertoire dans les exemples', () => {
    const noms = REPERTOIRE.map((oeuvre) => oeuvre.compositeur.split(' ').pop() ?? '');
    const exemplesDuRepertoire = FICHES_THEORIE.flatMap((fiche) => fiche.exemples).filter(
      (exemple) => noms.some((nom) => exemple.includes(nom)),
    );
    expect(exemplesDuRepertoire.length).toBeGreaterThan(10);
  });
});
