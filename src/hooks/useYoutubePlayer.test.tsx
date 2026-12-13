// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { YTNamespace, YTPlayerEvent } from '../types/youtube';
import { useYoutubePlayer } from './useYoutubePlayer';

const ETATS = {
  UNSTARTED: -1,
  ENDED: 0,
  PLAYING: 1,
  PAUSED: 2,
  BUFFERING: 3,
  CUED: 5,
};

class FakePlayer {
  static instances: FakePlayer[] = [];

  options: {
    events?: {
      onReady?: (event: YTPlayerEvent) => void;
      onStateChange?: (event: YTPlayerEvent) => void;
      onError?: (event: YTPlayerEvent) => void;
    };
  };

  currentTime = 0;
  iframe: HTMLIFrameElement;
  playVideo = vi.fn();
  pauseVideo = vi.fn();
  seekTo = vi.fn();
  cueVideoById = vi.fn();
  loadVideoById = vi.fn();
  getCurrentTime = () => this.currentTime;
  getDuration = () => 100;
  destroy = vi.fn(() => this.iframe.remove());

  constructor(element: HTMLElement, options: FakePlayer['options']) {
    this.options = options;
    this.iframe = document.createElement('iframe');
    element.appendChild(this.iframe);
    FakePlayer.instances.push(this);
  }

  private evenement(): YTPlayerEvent {
    return { target: this as unknown as YTPlayerEvent['target'], data: 0 };
  }

  emettreEtat(data: number) {
    this.options.events?.onStateChange?.({ ...this.evenement(), data });
  }

  emettrePret() {
    this.options.events?.onReady?.(this.evenement());
  }
}

describe('useYoutubePlayer', () => {
  beforeEach(() => {
    FakePlayer.instances = [];
    window.YT = {
      Player: FakePlayer as unknown as YTNamespace['Player'],
      PlayerState: ETATS,
    };
  });

  afterEach(() => {
    delete window.YT;
    document.body.innerHTML = '';
  });

  it('prépare l’extrait sans lancer la lecture, puis joue dans le geste', async () => {
    const onPlaybackStarted = vi.fn();
    const { result } = renderHook(() => useYoutubePlayer({ onPlaybackStarted }));
    result.current.hostRef.current = document.createElement('div');
    document.body.appendChild(result.current.hostRef.current);

    await act(async () => {
      await result.current.preparer({ videoId: 'abc', debutSec: 30, finSec: 75 });
    });

    const player = FakePlayer.instances[0];
    expect(player).toBeDefined();
    expect(result.current.status).toBe('loading');

    act(() => player.emettrePret());
    expect(result.current.status).toBe('ready');
    expect(player.playVideo).not.toHaveBeenCalled();
    expect(result.current.currentTime).toBe(30);

    act(() => result.current.play());
    expect(player.playVideo).toHaveBeenCalledTimes(1);
  });

  it('signale le démarrage réel et cale la position affichée sur les déplacements', async () => {
    const onPlaybackStarted = vi.fn();
    const { result } = renderHook(() => useYoutubePlayer({ onPlaybackStarted }));
    result.current.hostRef.current = document.createElement('div');
    document.body.appendChild(result.current.hostRef.current);

    await act(async () => {
      await result.current.preparer({ videoId: 'abc', debutSec: 30, finSec: 75 });
    });
    const player = FakePlayer.instances[0];
    act(() => player.emettrePret());

    act(() => {
      result.current.seek(10);
    });
    expect(player.seekTo).toHaveBeenCalledWith(40, true);
    expect(result.current.currentTime).toBe(40);

    player.currentTime = 40;
    act(() => result.current.play());
    act(() => player.emettreEtat(ETATS.PLAYING));
    expect(onPlaybackStarted).toHaveBeenCalledWith(40);

    act(() => player.emettreEtat(ETATS.PAUSED));
    expect(result.current.playing).toBe(false);
  });

  it('réutilise le lecteur et cale la fin de l’extrait sur la vidéo suivante', async () => {
    const { result } = renderHook(() => useYoutubePlayer());
    result.current.hostRef.current = document.createElement('div');
    document.body.appendChild(result.current.hostRef.current);

    await act(async () => {
      await result.current.preparer({ videoId: 'abc', debutSec: 30, finSec: 75 });
    });
    const player = FakePlayer.instances[0];
    act(() => player.emettrePret());

    await act(async () => {
      await result.current.preparer({ videoId: 'def', debutSec: 5, finSec: 50 });
    });

    expect(FakePlayer.instances).toHaveLength(1);
    expect(player.cueVideoById).toHaveBeenCalledWith({
      videoId: 'def',
      startSeconds: 5,
      endSeconds: 50,
    });
    expect(result.current.currentTime).toBe(5);
    expect(result.current.status).toBe('ready');
  });
});
