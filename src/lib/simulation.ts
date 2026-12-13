import { ExtraitQuiz, ReponseExtrait, ResultatExtrait } from '../types/domain';
import { evaluateReponse } from './quiz';

export interface BilanSimulation {
  resultats: ResultatExtrait[];
  points: number;
  total: number;
  pourcentage: number;
}

/** Corrige une session complète : chaque extrait est associé à la réponse du même rang. */
export function evaluerSession(
  extraits: readonly ExtraitQuiz[],
  reponses: readonly ReponseExtrait[],
): ResultatExtrait[] {
  return extraits.map((extrait, index) => evaluateReponse(extrait, reponses[index] ?? {}));
}

export function calculerBilan(resultats: readonly ResultatExtrait[]): BilanSimulation {
  const points = resultats.reduce((cumul, resultat) => cumul + resultat.points, 0);
  const total = resultats.length * 3;
  const pourcentage = total === 0 ? 0 : Math.round((points / total) * 100);

  return { resultats: [...resultats], points, total, pourcentage };
}

export function mentionBilan(pourcentage: number): string {
  if (pourcentage >= 90) return 'Excellent, tu maîtrises le programme.';
  if (pourcentage >= 70) return 'Bonne maîtrise, quelques repères à consolider.';
  if (pourcentage >= 50) return 'Les bases sont là : relis les mini-fiches des extraits manqués.';
  return 'À retravailler : commence par le Répertoire, puis refais une simulation.';
}
