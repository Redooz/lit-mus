import { describe, expect, it } from 'vitest';
import { CATEGORIE_BY_ID, EPOQUES, REPERTOIRE } from '../data/repertoire';
import type { Oeuvre } from '../types/domain';
import {
  buildExtraitQuiz,
  buildSimulationSession,
  choisirDistracteurs,
  dureeExtraitEffective,
  evaluateReponse,
  formatTime,
  pickNextPracticeOeuvre,
  pickRandomStart,
  scoreCategorieDistracteur,
  scoreOeuvreDistracteur,
  shuffleWithRng,
} from './quiz';

function createSeededRng(seed = 42): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function oeuvreFactice(epoque: Oeuvre['epoque'], categorieId: string): Oeuvre {
  return {
    id: `factice-${epoque}-${categorieId}`,
    ordrePlaylist: 0,
    youtubeId: 'factice',
    titre: 'Œuvre factice',
    compositeur: 'Compositeur factice',
    annee: '2026',
    epoque,
    categorieId,
    dureeTotaleSec: 100,
    plageEcoute: { debutSec: 0, finSec: 100 },
    reperesEcoute: [],
    noteCours: '',
    contexte: '',
    esthetique: [],
    comparaison: { avec: '', texte: '' },
  };
}

describe('Répertoire', () => {
  it('contient exactement les 20 œuvres de la playlist avec catégories et plages valides', () => {
    expect(REPERTOIRE).toHaveLength(20);
    const ytIds = new Set(REPERTOIRE.map((o) => o.youtubeId));
    expect(ytIds.size).toBe(20);

    for (const oeuvre of REPERTOIRE) {
      expect(CATEGORIE_BY_ID[oeuvre.categorieId]).toBeDefined();
      expect(oeuvre.plageEcoute.debutSec).toBeGreaterThanOrEqual(0);
      expect(oeuvre.plageEcoute.finSec).toBeLessThanOrEqual(oeuvre.dureeTotaleSec);
      expect(oeuvre.plageEcoute.finSec - oeuvre.plageEcoute.debutSec).toBeGreaterThanOrEqual(45);
      expect(oeuvre.reperesEcoute.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('classe le Quatuor op. 131 de Beethoven en Classique', () => {
    const beethoven = REPERTOIRE.find((o) => o.id === 'beethoven-op131');
    expect(beethoven?.epoque).toBe('classique');
  });

  it('répartit les cinq époques et distingue moderne et contemporain', () => {
    expect(EPOQUES).toHaveLength(5);
    expect(new Set(REPERTOIRE.map((oeuvre) => oeuvre.epoque))).toEqual(
      new Set(EPOQUES.map((epoque) => epoque.id)),
    );
    expect(REPERTOIRE.find((o) => o.id === 'debussy-pagodes')?.epoque).toBe('moderne');
    expect(REPERTOIRE.find((o) => o.id === 'reich-music-18-musicians')?.epoque).toBe(
      'contemporain',
    );
  });

  it('garde chaque année dans les bornes de son époque', () => {
    const bornes: Record<string, [number, number]> = {
      baroque: [1600, 1750],
      classique: [1750, 1827],
      romantique: [1810, 1900],
      moderne: [1890, 1945],
      contemporain: [1945, 2100],
    };

    for (const oeuvre of REPERTOIRE) {
      const annee = Number(oeuvre.annee.match(/\d{4}/)?.[0]);
      const [min, max] = bornes[oeuvre.epoque];
      expect(annee).toBeGreaterThanOrEqual(min);
      expect(annee).toBeLessThanOrEqual(max);
    }
  });

  it('fournit un contexte, une esthétique et une comparaison pour chaque œuvre', () => {
    const normaliser = (texte: string) =>
      texte
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9 ]/g, '');

    for (const oeuvre of REPERTOIRE) {
      expect(oeuvre.contexte.length).toBeGreaterThan(40);
      expect(oeuvre.esthetique.length).toBeGreaterThanOrEqual(2);
      expect(oeuvre.comparaison.avec.length).toBeGreaterThan(2);
      expect(oeuvre.comparaison.texte.length).toBeGreaterThan(10);

      const reperes = new Set(oeuvre.reperesEcoute.map(normaliser));
      for (const trait of oeuvre.esthetique) {
        expect(reperes.has(normaliser(trait))).toBe(false);
      }
    }
  });
});

describe('Mélange déterministe', () => {
  it('produit une permutation prévisible pour un tirage donné', () => {
    expect(shuffleWithRng(['a', 'b', 'c', 'd'], () => 0)).toEqual(['b', 'c', 'd', 'a']);
    expect(shuffleWithRng(['a', 'b', 'c', 'd'], () => 0.9)).toEqual(['a', 'b', 'c', 'd']);
  });

  it('ne modifie pas la liste d’origine et gère les listes vides ou uniques', () => {
    const origine = ['a', 'b'];
    shuffleWithRng(origine, () => 0);
    expect(origine).toEqual(['a', 'b']);
    expect(shuffleWithRng([], () => 0)).toEqual([]);
    expect(shuffleWithRng(['seul'], () => 0)).toEqual(['seul']);
  });

  it('reste valide même si le générateur renvoie 1', () => {
    expect(shuffleWithRng(['a', 'b', 'c'], () => 1)).toEqual(['a', 'b', 'c']);
  });
});

describe('Point de départ d’un extrait', () => {
  const oeuvre = oeuvreFactice('baroque', 'opera');
  oeuvre.plageEcoute = { debutSec: 10, finSec: 100 };

  it('tire un départ dans la plage, bornes incluses', () => {
    expect(pickRandomStart(oeuvre, 45, () => 0)).toBe(10);
    expect(pickRandomStart(oeuvre, 45, () => 0.5)).toBe(33);
    expect(pickRandomStart(oeuvre, 45, () => 0.999999)).toBe(55);
    expect(pickRandomStart(oeuvre, 45, () => 1)).toBe(55);
  });

  it('raccourcit l’extrait plutôt que de déborder d’une plage trop courte', () => {
    const courte = { ...oeuvre, plageEcoute: { debutSec: 10, finSec: 50 } };
    const exacte = { ...oeuvre, plageEcoute: { debutSec: 10, finSec: 55 } };

    expect(dureeExtraitEffective(courte, 45)).toBe(40);
    expect(dureeExtraitEffective(exacte, 45)).toBe(45);
    expect(pickRandomStart(courte, 45, () => 0.5)).toBe(10);

    const quiz = buildExtraitQuiz(courte, 45, () => 0.5);
    expect(quiz.dureeExtraitSec).toBe(40);
    expect(quiz.debutSec + quiz.dureeExtraitSec).toBeLessThanOrEqual(
      courte.plageEcoute.finSec,
    );
  });

  it('garde toujours l’extrait entier dans la plage curatée', () => {
    const rng = createSeededRng(123);
    for (const item of REPERTOIRE) {
      const depart = pickRandomStart(item, 60, rng);
      expect(depart).toBeGreaterThanOrEqual(item.plageEcoute.debutSec);
      expect(depart + 60).toBeLessThanOrEqual(item.plageEcoute.finSec);
    }
  });
});

describe('Pertinence des distracteurs d’œuvre', () => {
  const cible = oeuvreFactice('baroque', 'opera');

  it('cumule époque, genre et formation', () => {
    expect(scoreOeuvreDistracteur(cible, oeuvreFactice('baroque', 'opera'))).toBe(7);
  });

  it('compte chaque critère séparément', () => {
    expect(scoreOeuvreDistracteur(cible, oeuvreFactice('baroque', 'oratorio'))).toBe(5);
    expect(scoreOeuvreDistracteur(cible, oeuvreFactice('romantique', 'opera'))).toBe(4);
    expect(scoreOeuvreDistracteur(cible, oeuvreFactice('baroque', 'fugue'))).toBe(3);
    expect(scoreOeuvreDistracteur(cible, oeuvreFactice('classique', 'fugue'))).toBe(1);
    expect(scoreOeuvreDistracteur(cible, oeuvreFactice('romantique', 'fugue'))).toBe(0);
  });
});

describe('Pertinence des distracteurs de catégorie', () => {
  const cible = CATEGORIE_BY_ID.opera;

  it('cumule formation et période principale', () => {
    expect(scoreCategorieDistracteur(cible, CATEGORIE_BY_ID.oratorio, 'baroque')).toBe(5);
  });

  it('compte chaque critère séparément', () => {
    expect(scoreCategorieDistracteur(cible, CATEGORIE_BY_ID.lied, 'baroque')).toBe(3);
    expect(scoreCategorieDistracteur(cible, CATEGORIE_BY_ID.fugue, 'baroque')).toBe(2);
    expect(scoreCategorieDistracteur(cible, CATEGORIE_BY_ID.nocturne, 'baroque')).toBe(0);
  });
});

describe('Sélection des distracteurs', () => {
  it('tire dans le haut du classement par pertinence', () => {
    const scores: Record<string, number> = { a: 0, b: 10, c: 5, d: 1 };
    const choisis = choisirDistracteurs(['a', 'b', 'c', 'd'], (x) => scores[x], 2, () => 0);
    expect(choisis).toEqual(['c', 'd']);
  });

  it('ignore les candidats les moins pertinents', () => {
    const candidats = Array.from({ length: 10 }, (_, index) => `item${index}`);
    const scores = Object.fromEntries(candidats.map((id, index) => [id, 10 - index]));
    const choisis = choisirDistracteurs(candidats, (x) => scores[x], 3, createSeededRng(1));
    expect(choisis).toEqual(['item5', 'item1', 'item6']);
  });

  it('départage les ex æquo de façon déterministe', () => {
    const valeurs = [0.9, 0.1, 0];
    const rng = () => valeurs.shift() ?? 0;
    const choisis = choisirDistracteurs(['a', 'b'], () => 0, 1, rng);
    expect(choisis).toEqual(['a']);
  });
});

describe('Génération des extraits et QCM', () => {
  it('génère 4 choix uniques incluant la bonne réponse pour Œuvre et Catégorie', () => {
    const rng = createSeededRng(7);
    for (const oeuvre of REPERTOIRE) {
      const quiz = buildExtraitQuiz(oeuvre, 45, rng);

      expect(quiz.questionOeuvre.options).toHaveLength(4);
      expect(new Set(quiz.questionOeuvre.options.map((o) => o.id)).size).toBe(4);
      expect(
        quiz.questionOeuvre.options.some((o) => o.id === quiz.questionOeuvre.bonneReponseId),
      ).toBe(true);

      expect(quiz.questionCategorie.options).toHaveLength(4);
      expect(new Set(quiz.questionCategorie.options.map((o) => o.id)).size).toBe(4);
      expect(
        quiz.questionCategorie.options.some(
          (o) => o.id === quiz.questionCategorie.bonneReponseId,
        ),
      ).toBe(true);
    }
  });

  it('affiche le titre et le compositeur de chaque œuvre proposée', () => {
    const quiz = buildExtraitQuiz(REPERTOIRE[0], 45, createSeededRng(3));
    for (const option of quiz.questionOeuvre.options) {
      const oeuvre = REPERTOIRE.find((o) => o.id === option.id);
      expect(option.label).toBe(oeuvre?.titre);
      expect(option.sousTitre).toBe(oeuvre?.compositeur);
    }
  });

  it('propose les cinq époques du cours avec leur période', () => {
    const quiz = buildExtraitQuiz(REPERTOIRE[0], 45, createSeededRng(3));
    expect(quiz.questionEpoque.options).toEqual(
      EPOQUES.map((epoque) => ({
        id: epoque.id,
        label: epoque.label,
        sousTitre: epoque.periode,
      })),
    );
    expect(quiz.questionEpoque.bonneReponseId).toBe(REPERTOIRE[0].epoque);
  });

  it('propose les libellés exacts des catégories', () => {
    const quiz = buildExtraitQuiz(REPERTOIRE[0], 45, createSeededRng(3));
    for (const option of quiz.questionCategorie.options) {
      expect(option.label).toBe(CATEGORIE_BY_ID[option.id].label);
    }
  });

  it('choisit des distracteurs d’œuvre pertinents', () => {
    const cible = REPERTOIRE.find((oeuvre) => oeuvre.id === 'barrett-opening')!;
    const quiz = buildExtraitQuiz(cible, 45, () => 0);
    const distracteurs = quiz.questionOeuvre.options
      .map((option) => option.id)
      .filter((id) => id !== cible.id)
      .sort();

    expect(distracteurs).toEqual(
      ['debussy-pagodes', 'messiaen-mode-valeurs', 'reich-music-18-musicians'].sort(),
    );
  });

  it('choisit des distracteurs de catégorie pertinents', () => {
    const cible = REPERTOIRE.find((oeuvre) => oeuvre.id === 'monteverdi-orfeo')!;
    const quiz = buildExtraitQuiz(cible, 45, () => 0);
    const distracteurs = quiz.questionCategorie.options
      .map((option) => option.id)
      .filter((id) => id !== cible.categorieId)
      .sort();

    expect(distracteurs).toEqual(['lied', 'melodie', 'ouverture-opera'].sort());
  });

  it('génère une session de simulation sans doublons', () => {
    const session = buildSimulationSession(
      { nombreExtraits: 10, dureeExtraitSec: 45, ecoutesMax: 2, chronoReponseSec: null },
      createSeededRng(99),
    );

    expect(session).toHaveLength(10);
    expect(new Set(session.map((e) => e.oeuvre.id)).size).toBe(10);
  });

  it('tire les extraits de simulation dans l’ordre du mélange', () => {
    const session = buildSimulationSession(
      { nombreExtraits: 10, dureeExtraitSec: 45, ecoutesMax: 2, chronoReponseSec: null },
      () => 0,
    );
    expect(session.map((e) => e.oeuvre.id)).toEqual(
      REPERTOIRE.slice(1, 11).map((o) => o.id),
    );
  });
});

describe('Mode Pratique', () => {
  it('propose une œuvre différente de l’œuvre courante', () => {
    expect(pickNextPracticeOeuvre(null, () => 0).id).toBe(REPERTOIRE[0].id);
    expect(pickNextPracticeOeuvre(REPERTOIRE[0].id, () => 0).id).toBe(REPERTOIRE[1].id);
    expect(pickNextPracticeOeuvre(REPERTOIRE[0].id, () => 0.999).id).toBe(
      REPERTOIRE[REPERTOIRE.length - 1].id,
    );
    expect(pickNextPracticeOeuvre(REPERTOIRE[0].id, () => 1).id).toBe(
      REPERTOIRE[REPERTOIRE.length - 1].id,
    );
  });

  it('ne repropose jamais l’œuvre courante', () => {
    const rng = createSeededRng(17);
    for (let index = 0; index < 50; index += 1) {
      const choix = pickNextPracticeOeuvre(REPERTOIRE[0].id, rng);
      expect(choix.id).not.toBe(REPERTOIRE[0].id);
    }
  });
});

describe('Correction et formatage', () => {
  it('calcule 1 point par question exacte (0 à 3 pts)', () => {
    const extrait = buildExtraitQuiz(REPERTOIRE[0], 45, createSeededRng(5));

    expect(
      evaluateReponse(extrait, {
        oeuvreId: extrait.oeuvre.id,
        epoqueId: extrait.oeuvre.epoque,
        categorieId: extrait.oeuvre.categorieId,
      }).points,
    ).toBe(3);

    expect(
      evaluateReponse(extrait, {
        oeuvreId: extrait.oeuvre.id,
        epoqueId: 'romantique',
        categorieId: 'minimalisme',
      }).points,
    ).toBe(1);

    expect(evaluateReponse(extrait, {}).points).toBe(0);
  });

  it('expose le détail de chaque réponse', () => {
    const extrait = buildExtraitQuiz(REPERTOIRE[0], 45, createSeededRng(5));
    const resultat = evaluateReponse(extrait, {
      oeuvreId: extrait.oeuvre.id,
      epoqueId: 'romantique',
      categorieId: extrait.oeuvre.categorieId,
    });

    expect(resultat.oeuvreExacte).toBe(true);
    expect(resultat.epoqueExacte).toBe(false);
    expect(resultat.categorieExacte).toBe(true);
  });

  it('formate les durées en mm:ss', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(78)).toBe('1:18');
    expect(formatTime(-4)).toBe('0:00');
  });
});
