import { describe, expect, it } from 'vitest';
import { QUESTIONS_BY_ID, QUESTIONS_THEORIE } from '../data/questions';
import { FICHE_BY_ID } from '../data/theorie';
import type { QuestionTheorie } from '../types/domain';
import {
  CLE_SCORES_THEORIE,
  THEMES,
  choisirQuestions,
  ecrireScores,
  effacerScores,
  enregistrerMeilleurScore,
  estCorrecte,
  estScoreValide,
  lireScores,
  pourcentage,
  type StockageLocal,
} from './theorie';

function createSeededRng(seed = 42): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function stockageMemoire(): StockageLocal & { contenu: Map<string, string> } {
  const contenu = new Map<string, string>();
  return {
    contenu,
    getItem: (cle) => contenu.get(cle) ?? null,
    setItem: (cle, valeur) => {
      contenu.set(cle, valeur);
    },
    removeItem: (cle) => {
      contenu.delete(cle);
    },
  };
}

describe('Questions de théorie', () => {
  it('contient soixante questions, douze par thème, toutes structurées', () => {
    expect(QUESTIONS_THEORIE).toHaveLength(60);
    expect(new Set(QUESTIONS_THEORIE.map((question) => question.id)).size).toBe(60);

    const themes = ['baroque', 'classique', 'romantique', 'moderne', 'contemporain'] as const;
    for (const theme of themes) {
      expect(QUESTIONS_THEORIE.filter((question) => question.theme === theme)).toHaveLength(12);
    }

    for (const question of QUESTIONS_THEORIE) {
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options.map((option) => option.id)).size).toBe(4);
      expect(question.options.some((option) => option.id === question.bonneReponseId)).toBe(true);
      expect(question.explication.length).toBeGreaterThan(20);
      expect(FICHE_BY_ID[question.ficheId]).toBeDefined();
    }
  });
});

describe('Tirage du quiz', () => {
  it('tire dix questions uniques du thème demandé', () => {
    const questions = choisirQuestions('baroque', 10, createSeededRng(3));
    expect(questions).toHaveLength(10);
    expect(new Set(questions.map((question) => question.id)).size).toBe(10);
    expect(questions.every((question) => question.theme === 'baroque')).toBe(true);
  });

  it('équilibre le thème mixte sur les cinq époques', () => {
    const questions = choisirQuestions('mixte', 10, createSeededRng(9));
    expect(questions).toHaveLength(10);
    expect(new Set(questions.map((question) => question.theme))).toEqual(
      new Set(['baroque', 'classique', 'romantique', 'moderne', 'contemporain']),
    );
    for (const theme of ['baroque', 'classique', 'romantique', 'moderne', 'contemporain']) {
      expect(questions.filter((question) => question.theme === theme)).toHaveLength(2);
    }
  });

  it('mélange réellement les options et varie la position de la bonne réponse', () => {
    const questions = choisirQuestions('classique', 10, createSeededRng(5));
    for (const question of questions) {
      expect(question.options).toHaveLength(4);
      expect(question.options.some((option) => option.id === question.bonneReponseId)).toBe(true);
    }

    const reordonnees = questions.filter(
      (question) => question.options[0].id !== QUESTIONS_BY_ID[question.id].options[0].id,
    );
    expect(reordonnees.length).toBeGreaterThan(0);

    const positions = questions.map((question) =>
      question.options.findIndex((option) => option.id === question.bonneReponseId),
    );
    expect(new Set(positions).size).toBeGreaterThan(1);
  });
});

describe('Correction', () => {
  const question: QuestionTheorie = QUESTIONS_THEORIE[0];

  it('reconnaît la bonne réponse et calcule le pourcentage', () => {
    expect(estCorrecte(question, question.bonneReponseId)).toBe(true);
    expect(estCorrecte(question, 'autre')).toBe(false);
    expect(pourcentage(7, 10)).toBe(70);
    expect(pourcentage(0, 0)).toBe(0);
  });

  it('garde le meilleur score et ignore un moins bon', () => {
    const premier = enregistrerMeilleurScore({}, 'baroque', 6, 10, '2026-12-01');
    expect(premier.baroque).toEqual({ points: 6, total: 10, date: '2026-12-01' });

    const moinsBon = enregistrerMeilleurScore(premier, 'baroque', 5, 10, '2026-12-02');
    expect(moinsBon).toBe(premier);

    const meilleur = enregistrerMeilleurScore(premier, 'baroque', 8, 10, '2026-12-03');
    expect(meilleur.baroque?.points).toBe(8);

    const memeScore = enregistrerMeilleurScore(meilleur, 'baroque', 8, 10, '2026-12-04');
    expect(memeScore).toBe(meilleur);
  });

  it('ignore un total nul', () => {
    const scores = enregistrerMeilleurScore({}, 'mixte', 0, 0);
    expect(scores).toEqual({});
  });
});

describe('Scores locaux', () => {
  it('écrit, relit et efface les scores', () => {
    const stockage = stockageMemoire();
    const scores = enregistrerMeilleurScore({}, 'romantique', 9, 10, '2026-12-05');

    ecrireScores(stockage, scores);
    expect(stockage.contenu.get(CLE_SCORES_THEORIE)).toBeTruthy();
    expect(lireScores(stockage)).toEqual(scores);

    expect(effacerScores(stockage)).toEqual({});
    expect(stockage.contenu.has(CLE_SCORES_THEORIE)).toBe(false);
    expect(lireScores(stockage)).toEqual({});
  });

  it('tolère un contenu absent, vide, illisible ou invalide', () => {
    const stockage = stockageMemoire();
    expect(lireScores(stockage)).toEqual({});

    stockage.setItem(CLE_SCORES_THEORIE, '');
    expect(lireScores(stockage)).toEqual({});

    stockage.setItem(CLE_SCORES_THEORIE, 'null');
    expect(lireScores(stockage)).toEqual({});

    stockage.setItem(CLE_SCORES_THEORIE, '42');
    expect(lireScores(stockage)).toEqual({});

    stockage.setItem(CLE_SCORES_THEORIE, 'pas du json');
    expect(lireScores(stockage)).toEqual({});

    stockage.setItem(
      CLE_SCORES_THEORIE,
      JSON.stringify({ baroque: { points: 42, total: 10, date: 'x' }, inconnu: {} }),
    );
    expect(lireScores(stockage)).toEqual({});
  });

  it('refuse chaque forme de score invalide', () => {
    const cas: unknown[] = [
      null,
      42,
      'score',
      { points: '6', total: 10, date: 'x' },
      { points: Number.NaN, total: 10, date: 'x' },
      { points: -1, total: 10, date: 'x' },
      { points: 6, total: '10', date: 'x' },
      { points: 6, total: Number.NaN, date: 'x' },
      { points: 6, total: 0, date: 'x' },
      { points: 0, total: 0, date: 'x' },
      { points: 11, total: 10, date: 'x' },
      { points: 6, total: 10, date: 5 },
    ];

    for (const valeur of cas) {
      const stockage = stockageMemoire();
      stockage.setItem(CLE_SCORES_THEORIE, JSON.stringify({ baroque: valeur }));
      expect(lireScores(stockage)).toEqual({});
    }
  });

  it('valide chaque forme de score acceptée ou refusée', () => {
    expect(estScoreValide({ points: 0, total: 10, date: 'x' })).toBe(true);
    expect(estScoreValide({ points: 10, total: 10, date: 'x' })).toBe(true);

    const refuses: unknown[] = [
      null,
      42,
      'score',
      {},
      { points: '6', total: 10, date: 'x' },
      { points: Number.NaN, total: 10, date: 'x' },
      { points: -1, total: 10, date: 'x' },
      { points: 6, total: '10', date: 'x' },
      { points: 6, total: Number.NaN, date: 'x' },
      { points: 6, total: 0, date: 'x' },
      { points: 0, total: 0, date: 'x' },
      { points: 6, total: -1, date: 'x' },
      { points: 11, total: 10, date: 'x' },
      { points: 6, total: 10, date: 5 },
    ];
    for (const valeur of refuses) {
      expect(estScoreValide(valeur)).toBe(false);
    }
  });

  it('accepte un score nul mais valide, le thème mixte et protège la clé', () => {
    expect(CLE_SCORES_THEORIE).toBe('lit-mus.theorie.scores.v1');
    expect(THEMES).toContain('mixte');

    const stockage = stockageMemoire();
    stockage.setItem(
      CLE_SCORES_THEORIE,
      JSON.stringify({
        baroque: { points: 0, total: 10, date: '2026-12-01' },
        mixte: { points: 7, total: 10, date: '2026-12-02' },
      }),
    );
    expect(lireScores(stockage)).toEqual({
      baroque: { points: 0, total: 10, date: '2026-12-01' },
      mixte: { points: 7, total: 10, date: '2026-12-02' },
    });
  });



  it('renvoie un objet vide si le stockage lève une erreur', () => {
    const stockage: StockageLocal = {
      getItem: () => {
        throw new Error('indisponible');
      },
      setItem: () => undefined,
      removeItem: () => undefined,
    };
    expect(lireScores(stockage)).toEqual({});
  });
});
