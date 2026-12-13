// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { REPERTOIRE } from '../data/repertoire';
import { MiniFiche } from './MiniFiche';

describe('MiniFiche', () => {
  afterEach(() => cleanup());

  it('affiche le contexte, l’esthétique et la comparaison de l’œuvre', () => {
    const oeuvre = REPERTOIRE[0];
    render(<MiniFiche oeuvre={oeuvre} />);

    expect(screen.getByText('Contexte')).toBeTruthy();
    expect(screen.getByText(oeuvre.contexte)).toBeTruthy();
    expect(screen.getByText('Esthétique')).toBeTruthy();
    expect(screen.getByText(oeuvre.esthetique[0])).toBeTruthy();
    expect(screen.getByText(new RegExp(`À comparer — ${oeuvre.comparaison.avec}`))).toBeTruthy();
    expect(screen.getByText(oeuvre.comparaison.texte)).toBeTruthy();
    expect(screen.getByText('Repères d’écoute')).toBeTruthy();
  });
});
