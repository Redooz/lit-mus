// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { CLE_SCORES_THEORIE } from '../../lib/theorie';
import { TheoriePanel } from './TheoriePanel';

function installerStockage() {
  const donnees = new Map<string, string>();
  Object.defineProperty(window, 'localStorage', {
    configurable: true,
    value: {
      getItem: (cle: string) => donnees.get(cle) ?? null,
      setItem: (cle: string, valeur: string) => {
        donnees.set(cle, valeur);
      },
      removeItem: (cle: string) => {
        donnees.delete(cle);
      },
      clear: () => {
        donnees.clear();
      },
    },
  });
  return donnees;
}

describe('Onglet Théorie', () => {
  let donnees: Map<string, string>;

  beforeEach(() => {
    donnees = installerStockage();
  });

  afterEach(() => {
    cleanup();
  });

  it('parcourt le guide par époque et par courant', () => {
    render(<TheoriePanel />);

    expect(screen.getByText('Contexte')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Impressionnisme' }));
    expect(screen.getByText('Harmonies riches et flottantes, accords parallèles')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'La forme ouverte' }));
    expect(screen.getAllByText('La forme ouverte').length).toBeGreaterThan(0);
  });

  it('fait un quiz complet, corrige immédiatement et enregistre le score', () => {
    render(<TheoriePanel />);

    fireEvent.click(screen.getByRole('button', { name: 'Quiz' }));
    expect(screen.getAllByText('Pas encore de score')).toHaveLength(6);

    fireEvent.click(screen.getByRole('button', { name: /Baroque/ }));

    for (let numero = 1; numero <= 10; numero += 1) {
      const radios = screen.getAllByRole('radio');
      expect(radios).toHaveLength(4);
      fireEvent.click(radios[0]);
      fireEvent.click(screen.getByRole('button', { name: /Vérifier/ }));

      expect(screen.getByText(/^(Bonne réponse\.|Réponse incorrecte\.)$/)).toBeTruthy();
      fireEvent.click(
        screen.getByRole('button', {
          name: numero === 10 ? /Voir mon score/ : /Question suivante/,
        }),
      );
    }

    expect(screen.getByText(/Quiz terminé · Baroque/)).toBeTruthy();
    expect(donnees.get(CLE_SCORES_THEORIE)).toBeTruthy();
  });

  it('ouvre la fiche liée depuis une correction', () => {
    render(<TheoriePanel />);

    fireEvent.click(screen.getByRole('button', { name: 'Quiz' }));
    fireEvent.click(screen.getByRole('button', { name: /Classique/ }));
    fireEvent.click(screen.getAllByRole('radio')[0]);
    fireEvent.click(screen.getByRole('button', { name: /Vérifier/ }));
    fireEvent.click(screen.getByRole('button', { name: /Voir la fiche/ }));

    expect(screen.getByRole('button', { name: 'Fiches' }).getAttribute('aria-pressed')).toBe(
      'true',
    );
    expect(screen.getByText('Contexte')).toBeTruthy();
  });
});
