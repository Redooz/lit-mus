// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { REPERTOIRE } from '../data/repertoire';
import type { UseYoutubePlayerOptions } from '../hooks/useYoutubePlayer';

const mocks = vi.hoisted(() => ({
  currentTime: 0,
  preparer: vi.fn(),
  play: vi.fn(),
  pause: vi.fn(),
  seek: vi.fn(),
  resetError: vi.fn(),
  options: undefined as UseYoutubePlayerOptions | undefined,
}));

vi.mock('../hooks/useYoutubePlayer', () => ({
  useYoutubePlayer: (options: UseYoutubePlayerOptions) => {
    mocks.options = options;
    return {
      hostRef: { current: null },
      status: 'ready' as const,
      playing: false,
      currentTime: mocks.currentTime,
      preparer: mocks.preparer,
      play: mocks.play,
      pause: mocks.pause,
      seek: mocks.seek,
      resetError: mocks.resetError,
    };
  },
}));

import { BlindPlayer } from './BlindPlayer';

describe('BlindPlayer', () => {
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('ne consomme une écoute qu’au démarrage réel de la lecture', () => {
    render(<BlindPlayer oeuvre={REPERTOIRE[0]} maxEcoutes={2} />);

    expect(mocks.preparer).toHaveBeenCalledTimes(1);
    expect(screen.getByText('2 écoutes restantes')).toBeTruthy();

    fireEvent.click(screen.getByLabelText('Lire l’extrait'));
    expect(mocks.play).toHaveBeenCalledTimes(1);
    expect(screen.getByText('2 écoutes restantes')).toBeTruthy();

    act(() => mocks.options?.onPlaybackStarted?.(99999));
    expect(screen.getByText('1 écoute restante')).toBeTruthy();

    act(() => mocks.options?.onPlaybackStarted?.(99999));
    expect(screen.getByText('0 écoutes restantes')).toBeTruthy();

    const bouton = screen.getByLabelText('Lire l’extrait') as HTMLButtonElement;
    expect(bouton.disabled).toBe(true);
    expect((screen.getByLabelText('Position dans l’extrait') as HTMLInputElement).disabled).toBe(
      true,
    );

    act(() => mocks.options?.onPlaybackStarted?.(99999));
    expect(screen.getByText('0 écoutes restantes')).toBeTruthy();
  });

  it('permet de reprendre un extrait à mi-parcours quand le budget est épuisé', () => {
    const aleatoire = vi.spyOn(Math, 'random').mockReturnValue(0);
    mocks.currentTime = 30;
    render(<BlindPlayer oeuvre={REPERTOIRE[0]} maxEcoutes={1} />);

    act(() => mocks.options?.onPlaybackStarted?.(99999));
    expect(screen.getByText('0 écoutes restantes')).toBeTruthy();

    const bouton = screen.getByLabelText('Lire l’extrait') as HTMLButtonElement;
    expect(bouton.disabled).toBe(false);
    fireEvent.click(bouton);
    expect(mocks.play).toHaveBeenCalledTimes(1);
    aleatoire.mockRestore();
  });

  it('laisse les écoutes illimitées en Mode Pratique', () => {
    render(<BlindPlayer oeuvre={REPERTOIRE[0]} />);

    expect(screen.getByText('Écoutes illimitées')).toBeTruthy();
    act(() => mocks.options?.onPlaybackStarted?.(99999));
    expect(screen.getByText('Écoutes illimitées')).toBeTruthy();
  });
});
