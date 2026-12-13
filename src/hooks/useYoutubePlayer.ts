import { useCallback, useEffect, useRef, useState } from 'react';
import type { YTNamespace, YTPlayer } from '../types/youtube';
import { hasReachedEnd, seekTarget } from '../lib/player';

export type PlayerStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface ExtraitAudio {
  videoId: string;
  debutSec: number;
  finSec: number;
}

export interface UseYoutubePlayerOptions {
  /** Appelé quand la lecture démarre réellement, avec la position au démarrage. */
  onPlaybackStarted?: (positionSec: number) => void;
}

let apiPromise: Promise<YTNamespace> | null = null;

function loadIframeApi(): Promise<YTNamespace> {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (apiPromise) {
    return apiPromise;
  }

  apiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const precedent = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      precedent?.();
      if (window.YT?.Player) {
        resolve(window.YT);
      } else {
        apiPromise = null;
        reject(new Error("L'API YouTube n'a pas pu être initialisée."));
      }
    };

    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    script.onerror = () => {
      script.remove();
      apiPromise = null;
      reject(new Error("Le lecteur YouTube n'a pas pu être chargé."));
    };
    document.head.appendChild(script);
  });

  return apiPromise;
}

export function useYoutubePlayer(options: UseYoutubePlayerOptions = {}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const bornesRef = useRef<{ debutSec: number; finSec: number } | null>(null);
  const extraitRef = useRef<ExtraitAudio | null>(null);
  const demandeLectureRef = useRef(false);
  const callbackRef = useRef(options.onPlaybackStarted);

  const [status, setStatus] = useState<PlayerStatus>('idle');
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    callbackRef.current = options.onPlaybackStarted;
  }, [options.onPlaybackStarted]);

  const syncTime = useCallback(() => {
    const player = playerRef.current;
    if (!player) {
      return;
    }
    const temps = player.getCurrentTime();
    setCurrentTime(temps);

    const bornes = bornesRef.current;
    if (bornes && hasReachedEnd(temps, bornes.finSec)) {
      player.pauseVideo();
      demandeLectureRef.current = false;
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!playing) {
      return;
    }
    const intervalle = window.setInterval(syncTime, 200);
    return () => window.clearInterval(intervalle);
  }, [playing, syncTime]);

  useEffect(
    () => () => {
      playerRef.current?.destroy();
      playerRef.current = null;
    },
    [],
  );

  const preparer = useCallback(async (extrait: ExtraitAudio) => {
    extraitRef.current = extrait;
    bornesRef.current = { debutSec: extrait.debutSec, finSec: extrait.finSec };
    demandeLectureRef.current = false;
    setPlaying(false);
    setCurrentTime(extrait.debutSec);
    setStatus('loading');

    try {
      const YT = await loadIframeApi();
      const host = hostRef.current;
      if (!host) {
        setStatus('error');
        return;
      }

      const iframeExistant = host.querySelector('iframe');
      if (!playerRef.current || !iframeExistant || !host.isConnected) {
        playerRef.current?.destroy();
        playerRef.current = null;

        const cible = document.createElement('div');
        host.appendChild(cible);

        playerRef.current = new YT.Player(cible, {
          videoId: extrait.videoId,
          width: 200,
          height: 120,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin,
            start: extrait.debutSec,
            end: extrait.finSec,
          },
          events: {
            onReady: (event) => {
              const courant = extraitRef.current;
              if (courant) {
                event.target.seekTo(courant.debutSec, true);
                setCurrentTime(courant.debutSec);
              }
              setStatus('ready');
            },
            onStateChange: (event) => {
              if (event.data === YT.PlayerState.PLAYING) {
                setPlaying(true);
                if (demandeLectureRef.current) {
                  demandeLectureRef.current = false;
                  callbackRef.current?.(event.target.getCurrentTime());
                }
              } else if (event.data === YT.PlayerState.BUFFERING) {
                setPlaying(true);
              } else {
                demandeLectureRef.current = false;
                setPlaying(false);
                syncTime();
              }
            },
            onError: () => {
              setStatus('error');
              setPlaying(false);
            },
          },
        });
      } else {
        playerRef.current.cueVideoById({
          videoId: extrait.videoId,
          startSeconds: extrait.debutSec,
          endSeconds: extrait.finSec,
        });
      }
    } catch {
      setStatus('error');
      setPlaying(false);
    }
  }, [syncTime]);

  const play = useCallback(() => {
    const player = playerRef.current;
    if (!player) {
      return;
    }
    const bornes = bornesRef.current;
    if (bornes && hasReachedEnd(player.getCurrentTime(), bornes.finSec)) {
      player.seekTo(bornes.debutSec, true);
      setCurrentTime(bornes.debutSec);
    }
    demandeLectureRef.current = true;
    player.playVideo();
  }, []);

  const pause = useCallback(() => {
    demandeLectureRef.current = false;
    playerRef.current?.pauseVideo();
  }, []);

  const seek = useCallback((progressionSec: number) => {
    const player = playerRef.current;
    const bornes = bornesRef.current;
    if (!player || !bornes) {
      return;
    }
    const cible = seekTarget(progressionSec, bornes);
    player.seekTo(cible, true);
    setCurrentTime(cible);
  }, []);

  const resetError = useCallback(() => {
    setStatus(playerRef.current ? 'ready' : 'idle');
  }, []);

  return {
    hostRef,
    status,
    playing,
    currentTime,
    preparer,
    play,
    pause,
    seek,
    resetError,
  };
}
