// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('../../components/BlindPlayer', () => ({
  BlindPlayer: () => null,
}));

import { PratiquePanel } from './PratiquePanel';

describe('Mode Pratique', () => {
  afterEach(() => cleanup());

  it('exige les trois réponses avant de corriger, puis affiche la mini-fiche', () => {
    render(<PratiquePanel />);

    const verifier = screen.getByRole('button', { name: /Vérifier mes réponses/ });
    expect(verifier.getAttribute('aria-disabled')).toBe('true');

    const radios = screen.getAllByRole('radio');
    expect(radios).toHaveLength(13);
    expect(screen.getByText('E')).toBeTruthy();
    fireEvent.click(radios[0]);
    fireEvent.click(radios[4]);
    fireEvent.click(radios[9]);

    expect(verifier.getAttribute('aria-disabled')).toBe('false');
    fireEvent.click(verifier);

    expect(screen.getByText('Mini-fiche')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Extrait suivant/ })).toBeTruthy();
    expect(screen.getByText(/Parfait|Très bien|Une bonne réponse|Pas encore/)).toBeTruthy();
    expect((screen.getAllByRole('radio')[0] as HTMLInputElement).disabled).toBe(true);
  });

  it('repasse à un extrait vierge après validation', () => {
    render(<PratiquePanel />);

    const radios = screen.getAllByRole('radio');
    fireEvent.click(radios[0]);
    fireEvent.click(radios[4]);
    fireEvent.click(radios[9]);
    fireEvent.click(screen.getByRole('button', { name: /Vérifier mes réponses/ }));
    fireEvent.click(screen.getByRole('button', { name: /Extrait suivant/ }));

    expect(
      screen.getByRole('button', { name: /Vérifier mes réponses/ }).getAttribute('aria-disabled'),
    ).toBe('true');
    expect(screen.queryByText('Mini-fiche')).toBeNull();
  });
});
