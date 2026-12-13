import { describe, expect, it } from 'vitest';
import { clamp, excerptElapsed, hasReachedEnd, seekTarget } from './player';

describe('Bornes de lecture d’un extrait', () => {
  const bornes = { debutSec: 30, finSec: 75 };

  it('borne la position entre le début et la fin de l’extrait', () => {
    expect(clamp(-5, 0, 10)).toBe(0);
    expect(clamp(15, 0, 10)).toBe(10);
    expect(clamp(5, 0, 10)).toBe(5);
  });

  it('calcule le temps écoulé depuis le début de l’extrait sans déborder', () => {
    expect(excerptElapsed(30, 30, 45)).toBe(0);
    expect(excerptElapsed(50, 30, 45)).toBe(20);
    expect(excerptElapsed(200, 30, 45)).toBe(45);
    expect(excerptElapsed(10, 30, 45)).toBe(0);
  });

  it('détecte la fin de l’extrait avec une tolérance', () => {
    expect(hasReachedEnd(74.9, 75)).toBe(true);
    expect(hasReachedEnd(74.7, 75, 0.3)).toBe(true);
    expect(hasReachedEnd(70, 75)).toBe(false);
  });

  it('convertit une progression en position absolue dans les bornes', () => {
    expect(seekTarget(0, bornes)).toBe(30);
    expect(seekTarget(20, bornes)).toBe(50);
    expect(seekTarget(500, bornes)).toBe(75);
    expect(seekTarget(-10, bornes)).toBe(30);
  });
});
