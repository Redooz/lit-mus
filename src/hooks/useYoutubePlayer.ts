import { useCallback, useEffect, useRef, useState } from 'react';
import type { YTNamespace, YTPlayer } from '../types/youtube';
import { seekTarget } from '../lib/player';

export type PlayerStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface ExtraitAudio {
  videoId: string;
  debutSec: number;
  finSec: number;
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
        reject(new Error("L'API YouTube n'a pas pu être initialisée."));
      }
    };

    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    script.onerror = () => reject(new Error("Le lecteur YouTube n'a pas pu être chargé."));
    document.head.appendChild(script);
  });

  return apiPromise;
}

export function useYoutubePlayer() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const bornesRef = useRef<{ debutSec: number; finSec: number } | null>(null);

  const [status, setStatus] = useState<PlayerStatus>('idle');
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const syncTime = useCallback(() => {
    const player = playerRef.current;
    if (!player) {
      return;
    }
    const temps = player.getCurrentTime();
    setCurrentTime(temps);

    const bornes = bornesRef.current;
    if (bornes && temps >= bornes.finSec - 0.3) {
      player.pauseVideo();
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

  const load = useCallback(
    async (extrait: ExtraitAudio) => {
      bornesRef.current = { debutSec: extrait.debutSec, finSec: extrait.finSec };
      setStatus('loading');
      setCurrentTime(extrait.debutSec);

      try {
        const YT = await loadIframeApi();
        const host = hostRef.current;
        if (!host) {
          return;
        }

        if (!playerRef.current) {
          const cible = document.createElement('div');
          host.appendChild(cible);
          playerRef.current = new YT.Player(cible, {
            videoId: extrait.videoId,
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
            },
            events: {
              onReady: (event) => {
                setStatus('ready');
                event.target.seekTo(extrait.debutSec, true);
                event.target.playVideo();
              },
              onStateChange: (event) => {
                setPlaying(event.data === YT.PlayerState.PLAYING);
                if (event.data === YT.PlayerState.PLAYING) {
                  setStatus('ready');
                  syncTime();
                }
                if (event.data === YT.PlayerState.ENDED) {
                  setPlaying(false);
                }
              },
              onError: () => {
                setStatus('error');
                setPlaying(false);
              },
            },
          });
        } else {
          playerRef.current.loadVideoById({
            videoId: extrait.videoId,
            startSeconds: extrait.debutSec,
          });
        }
      } catch {
        setStatus('error');
        setPlaying(false);
      }
    },
    [syncTime],
  );

  const play = useCallback(() => {
    const player = playerRef.current;
    if (!player) {
      return;
    }
    const bornes = bornesRef.current;
    if (bornes && player.getCurrentTime() >= bornes.finSec - 0.5) {
      player.seekTo(bornes.debutSec, true);
    }
    player.playVideo();
  }, []);

  const pause = useCallback(() => {
    playerRef.current?.pauseVideo();
  }, []);

  const seek = useCallback((progressionSec: number) => {
    const player = playerRef.current;
    const bornes = bornesRef.current;
    if (!player || !bornes) {
      return;
    }
    player.seekTo(seekTarget(progressionSec, bornes), true);
  }, []);

  return {
    hostRef,
    status,
    playing,
    currentTime,
    load,
    play,
    pause,
    seek,
  };
}
