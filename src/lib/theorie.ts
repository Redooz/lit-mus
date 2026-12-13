import { QUESTIONS_THEORIE } from '../data/questions';
import { EPOQUES } from '../data/repertoire';
import { QuestionTheorie, ThemeTheorie } from '../types/domain';
import { Rng, shuffleWithRng } from './quiz';

export const NOMBRE_QUESTIONS_QUIZ = 10;
export const CLE_SCORES_THEORIE = 'lit-mus.theorie.scores.v1';

export const THEMES: ThemeTheorie[] = [...EPOQUES.map((epoque) => epoque.id), 'mixte'];

export interface ScoreTheorie {
  points: number;
  total: number;
  date: string;
}

export type ScoresTheorie = Partial<Record<ThemeTheorie, ScoreTheorie>>;

export interface StockageLocal {
  getItem(cle: string): string | null;
  setItem(cle: string, valeur: string): void;
  removeItem(cle: string): void;
}

function avecOptionsMelangees(question: QuestionTheorie, rng: Rng): QuestionTheorie {
  return { ...question, options: shuffleWithRng(question.options, rng) };
}

export function choisirQuestions(
  theme: ThemeTheorie,
  nombre = NOMBRE_QUESTIONS_QUIZ,
  rng: Rng = Math.random,
): QuestionTheorie[] {
  if (theme === 'mixte') {
    const parEpoque = Math.ceil(nombre / EPOQUES.length);
    const tirage = EPOQUES.flatMap((epoque) =>
      shuffleWithRng(
        QUESTIONS_THEORIE.filter((question) => question.theme === epoque.id),
        rng,
      ).slice(0, parEpoque),
    );
    return shuffleWithRng(tirage, rng)
      .slice(0, nombre)
      .map((question) => avecOptionsMelangees(question, rng));
  }

  const pool = QUESTIONS_THEORIE.filter((question) => question.theme === theme);
  return shuffleWithRng(pool, rng)
    .slice(0, Math.min(nombre, pool.length))
    .map((question) => avecOptionsMelangees(question, rng));
}

export function estCorrecte(question: QuestionTheorie, optionId: string): boolean {
  return question.bonneReponseId === optionId;
}

export function pourcentage(points: number, total: number): number {
  return total === 0 ? 0 : Math.round((points / total) * 100);
}

export function enregistrerMeilleurScore(
  scores: ScoresTheorie,
  theme: ThemeTheorie,
  points: number,
  total: number,
  date = new Date().toISOString(),
): ScoresTheorie {
  if (total <= 0) {
    return scores;
  }
  const actuel = scores[theme];
  if (actuel && actuel.points / actuel.total >= points / total) {
    return scores;
  }
  return { ...scores, [theme]: { points, total, date } };
}

export function estScoreValide(valeur: unknown): valeur is ScoreTheorie {
  if (typeof valeur !== 'object' || valeur === null) {
    return false;
  }
  const score = valeur as Record<string, unknown>;
  return (
    typeof score.points === 'number' &&
    Number.isFinite(score.points) &&
    score.points >= 0 &&
    typeof score.total === 'number' &&
    Number.isFinite(score.total) &&
    score.total > 0 &&
    score.points <= score.total &&
    typeof score.date === 'string'
  );
}

export function lireScores(stockage: StockageLocal): ScoresTheorie {
  try {
    const brut = stockage.getItem(CLE_SCORES_THEORIE);
    if (!brut) {
      return {};
    }
    const donnees: unknown = JSON.parse(brut);
    if (typeof donnees !== 'object' || donnees === null) {
      return {};
    }
    const scores: ScoresTheorie = {};
    for (const theme of THEMES) {
      const valeur = (donnees as Record<string, unknown>)[theme];
      if (estScoreValide(valeur)) {
        scores[theme] = { points: valeur.points, total: valeur.total, date: valeur.date };
      }
    }
    return scores;
  } catch {
    return {};
  }
}

export function ecrireScores(stockage: StockageLocal, scores: ScoresTheorie): void {
  stockage.setItem(CLE_SCORES_THEORIE, JSON.stringify(scores));
}

export function effacerScores(stockage: StockageLocal): ScoresTheorie {
  stockage.removeItem(CLE_SCORES_THEORIE);
  return {};
}
