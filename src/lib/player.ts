export interface BornesExtrait {
  debutSec: number;
  finSec: number;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Position (en secondes) écoulée depuis le début de l'extrait. */
export function excerptElapsed(currentTime: number, debutSec: number, dureeExtraitSec: number): number {
  return clamp(currentTime - debutSec, 0, dureeExtraitSec);
}

/** L'extrait est terminé lorsqu'on atteint sa fin, avec une petite tolérance de lecture. */
export function hasReachedEnd(currentTime: number, finSec: number, toleranceSec = 0.3): boolean {
  return currentTime >= finSec - toleranceSec;
}

/** Ramène une position de lecture à l'intérieur des bornes de l'extrait. */
export function seekTarget(progressionSec: number, bornes: BornesExtrait): number {
  return clamp(bornes.debutSec + progressionSec, bornes.debutSec, bornes.finSec);
}
