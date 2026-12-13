import { describe, expect, it } from 'vitest';
import { EPOQUES, REPERTOIRE } from './repertoire';
import {
  FICHES_COURANTS,
  FICHES_EPOQUES,
  FICHES_THEORIE,
  FICHE_BY_ID,
  NOTIONS_TRANSVERSALES,
} from './theorie';

describe('Fiches de théorie', () => {
  it('couvre les cinq époques, les six courants et les sept notions transversales', () => {
    expect(FICHES_EPOQUES).toHaveLength(5);
    expect(FICHES_COURANTS).toHaveLength(6);
    expect(NOTIONS_TRANSVERSALES).toHaveLength(7);
    expect(FICHES_THEORIE).toHaveLength(18);
    expect(new Set(FICHES_THEORIE.map((fiche) => fiche.id)).size).toBe(18);
    expect(FICHES_EPOQUES.map((fiche) => fiche.epoque).sort()).toEqual(
      EPOQUES.map((epoque) => epoque.id).sort(),
    );
  });

  it('couvre chaque exigence explicite du guide d’examen', () => {
    const texte = (id: string) =>
      [
        FICHE_BY_ID[id].contexte,
        ...FICHE_BY_ID[id].esthetique,
        ...FICHE_BY_ID[id].comparaisons.map((comparaison) => comparaison.titre),
      ].join(' ');

    expect(texte('baroque')).toMatch(/Florence/);
    expect(texte('baroque')).toMatch(/clavecin/i);
    expect(texte('baroque')).toMatch(/anglais/i);
    expect(texte('classique')).toMatch(/Gluck/);
    expect(texte('classique')).toMatch(/quatuor/i);
    expect(texte('romantique')).toMatch(/piano/i);
    expect(texte('romantique')).toMatch(/symphonie/i);
    expect(FICHE_BY_ID['opera-romantique']).toBeDefined();
    expect(FICHE_BY_ID['opera-romantique'].exemples.length).toBeGreaterThanOrEqual(2);
    expect(FICHE_BY_ID['forme-ouverte'].exemples.join(' ')).toMatch(/Klavierstück|Sonatas/);
    expect(FICHE_BY_ID['opera-aujourdhui'].exemples.join(' ')).toMatch(/Nixon|Amour de loin/);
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
    const normaliser = (texte: string) =>
      texte
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/oe/g, 'o')
        .replace(/[^a-z ]/g, ' ');
    const noms = REPERTOIRE.map(
      (oeuvre) => normaliser(oeuvre.compositeur).trim().split(' ').pop() ?? '',
    );
    const exemplesDuRepertoire = FICHES_THEORIE.flatMap((fiche) => fiche.exemples).filter(
      (exemple) => noms.some((nom) => normaliser(exemple).includes(nom)),
    );
    expect(exemplesDuRepertoire.length).toBeGreaterThan(10);
  });
});
