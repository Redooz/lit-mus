// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('../../components/BlindPlayer', () => ({
  BlindPlayer: () => null,
}));

import { RepertoirePanel } from './RepertoirePanel';

describe('Répertoire', () => {
  afterEach(() => cleanup());

  it('filtre par époque et par recherche', () => {
    render(<RepertoirePanel />);
    expect(screen.getAllByTestId('carte-oeuvre')).toHaveLength(20);

    fireEvent.click(screen.getByRole('button', { name: 'Baroque' }));
    expect(screen.getAllByTestId('carte-oeuvre')).toHaveLength(4);

    fireEvent.click(screen.getByRole('button', { name: 'Toutes' }));
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'flute' },
    });
    expect(screen.getAllByTestId('carte-oeuvre')).toHaveLength(1);
    expect(screen.getByText(/La Flûte enchantée/)).toBeTruthy();

    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: "l'orfeo" },
    });
    expect(screen.getAllByTestId('carte-oeuvre')).toHaveLength(1);

    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'schoenberg' },
    });
    expect(screen.getAllByTestId('carte-oeuvre')).toHaveLength(1);
    expect(screen.getByText(/Pierrot lunaire/)).toBeTruthy();
  });

  it('ouvre la mini-fiche et l’écoute libre d’une œuvre', () => {
    render(<RepertoirePanel />);

    fireEvent.click(screen.getByText(/Nocturne en mi bémol majeur/));
    expect(screen.getByText('Écoute libre')).toBeTruthy();
    expect(screen.getByText('Mini-fiche')).toBeTruthy();
    expect(screen.getAllByText('Frédéric Chopin · 1832').length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: 'Fermer la fiche' }));
    expect(screen.queryByText('Mini-fiche')).toBeNull();
  });

  it('affiche un message quand aucune œuvre ne correspond', () => {
    render(<RepertoirePanel />);
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'zzzz' },
    });
    expect(screen.getByText(/Aucune œuvre ne correspond/)).toBeTruthy();
  });
});
