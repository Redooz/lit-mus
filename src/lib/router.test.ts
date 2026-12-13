import { describe, expect, it } from 'vitest';
import { hashForRoute, routeFromHash } from './router';

describe('Routage par ancre', () => {
  it('reconnaît les trois routes de l’application', () => {
    expect(routeFromHash('#/pratique')).toBe('pratique');
    expect(routeFromHash('#/simulation')).toBe('simulation');
    expect(routeFromHash('#/theorie')).toBe('theorie');
    expect(routeFromHash('#/repertoire')).toBe('repertoire');
  });

  it('exige le préfixe #/ et retombe sur le Mode Pratique', () => {
    expect(routeFromHash('#simulation')).toBe('pratique');
    expect(routeFromHash('xxsimulation')).toBe('pratique');
    expect(routeFromHash('#/inconnue')).toBe('pratique');
    expect(routeFromHash('')).toBe('pratique');
    expect(routeFromHash('#/')).toBe('pratique');
  });

  it('ignore les espaces autour du nom de route', () => {
    expect(routeFromHash('#/simulation  ')).toBe('simulation');
    expect(routeFromHash('#/  simulation')).toBe('simulation');
  });

  it('produit un hash stable pour chaque route', () => {
    expect(hashForRoute('simulation')).toBe('#/simulation');
    expect(hashForRoute('theorie')).toBe('#/theorie');
    expect(routeFromHash(hashForRoute('repertoire'))).toBe('repertoire');
  });
});
