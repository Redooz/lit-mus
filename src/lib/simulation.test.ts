import { describe, expect, it } from 'vitest';
import { REPERTOIRE } from '../data/repertoire';
import { buildExtraitQuiz } from './quiz';
import { calculerBilan, evaluerSession, mentionBilan } from './simulation';

function createSeededRng(seed = 42): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

describe('Simulation', () => {
  const rng = createSeededRng(11);
  const extraits = [
    buildExtraitQuiz(REPERTOIRE[0], 45, rng),
    buildExtraitQuiz(REPERTOIRE[1], 45, rng),
  ];

  it('associe chaque réponse à l’extrait du même rang', () => {
    const resultats = evaluerSession(extraits, [
      {
        oeuvreId: extraits[0].oeuvre.id,
        epoqueId: extraits[0].oeuvre.epoque,
        categorieId: extraits[0].oeuvre.categorieId,
      },
    ]);

    expect(resultats).toHaveLength(2);
    expect(resultats[0].points).toBe(3);
    expect(resultats[1].points).toBe(0);
  });

  it('additionne les points et calcule le pourcentage', () => {
    const resultats = evaluerSession(extraits, [
      {
        oeuvreId: extraits[0].oeuvre.id,
        epoqueId: 'romantique',
        categorieId: extraits[0].oeuvre.categorieId,
      },
      {},
    ]);
    const bilan = calculerBilan(resultats);

    expect(bilan.points).toBe(2);
    expect(bilan.total).toBe(6);
    expect(bilan.pourcentage).toBe(33);
    expect(bilan.resultats).toHaveLength(2);
  });

  it('gère une session vide', () => {
    expect(calculerBilan([])).toEqual({
      resultats: [],
      points: 0,
      total: 0,
      pourcentage: 0,
    });
  });

  it('gradue la mention selon le pourcentage', () => {
    expect(mentionBilan(100)).toMatch(/Excellent/);
    expect(mentionBilan(90)).toMatch(/Excellent/);
    expect(mentionBilan(89)).toMatch(/Bonne maîtrise/);
    expect(mentionBilan(75)).toMatch(/Bonne maîtrise/);
    expect(mentionBilan(70)).toMatch(/Bonne maîtrise/);
    expect(mentionBilan(69)).toMatch(/bases/);
    expect(mentionBilan(55)).toMatch(/bases/);
    expect(mentionBilan(50)).toMatch(/bases/);
    expect(mentionBilan(49)).toMatch(/retravailler/);
    expect(mentionBilan(20)).toMatch(/retravailler/);
  });
});
