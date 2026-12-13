// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('../../components/BlindPlayer', () => ({
  BlindPlayer: () => null,
}));

import { SimulationPanel } from './SimulationPanel';

function repondreAuxTroisQuestions() {
  const radios = screen.getAllByRole('radio');
  expect(radios).toHaveLength(12);
  fireEvent.click(radios[0]);
  fireEvent.click(radios[4]);
  fireEvent.click(radios[8]);
}

describe('Mode Simulation', () => {
  afterEach(() => cleanup());

  it('enchaîne les extraits sans correction puis affiche le bilan', () => {
    render(<SimulationPanel />);

    fireEvent.click(screen.getByRole('button', { name: '5' }));
    fireEvent.click(screen.getByRole('button', { name: /Commencer la simulation/ }));

    expect(screen.getByText('Extrait 1 / 5')).toBeTruthy();
    expect(screen.queryByText('Mini-fiche')).toBeNull();

    for (let rang = 1; rang <= 5; rang += 1) {
      repondreAuxTroisQuestions();
      const action =
        rang === 5 ? /Voir le bilan/ : /Valider et continuer/;
      fireEvent.click(screen.getByRole('button', { name: action }));
    }

    expect(screen.getByText('Bilan de la simulation')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Nouvelle simulation/ })).toBeTruthy();
    expect(screen.getAllByText('Mini-fiche')).toHaveLength(5);
  });

  it('bloque la validation tant que les trois réponses ne sont pas données', () => {
    render(<SimulationPanel />);

    fireEvent.click(screen.getByRole('button', { name: '5' }));
    fireEvent.click(screen.getByRole('button', { name: /Commencer la simulation/ }));

    const valider = screen.getByRole('button', { name: /Valider et continuer/ });
    expect(valider.getAttribute('aria-disabled')).toBe('true');

    fireEvent.click(screen.getAllByRole('radio')[0]);
    expect(valider.getAttribute('aria-disabled')).toBe('true');
  });
});
