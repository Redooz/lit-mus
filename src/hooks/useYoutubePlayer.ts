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

const DELAI_API_MS = 12000;
const DELAI_PRET_MS = 15000;

let apiPromise: Promise<YTNamespace> | null = null;

function loadIframeApi(): Promise<YTNamespace> {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (apiPromise) {
    return apiPromise;
  }

  apiPromise = new Promise<YTNamespace>((resolve, reject) => {
    let termine = false;
    let minuterie = 0;

    const echouer = (erreur: Error) => {
      if (termine) return;
      termine = true;
      window.clearTimeout(minuterie);
      apiPromise = null;
      reject(erreur);
    };

    const reussir = (yt: YTNamespace) => {
      if (termine) return;
      termine = true;
      window.clearTimeout(minuterie);
      resolve(yt);
    };

    minuterie = window.setTimeout(() => {
      echouer(new Error("Le lecteur YouTube met trop de temps à répondre."));
    }, DELAI_API_MS);

    const precedent = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      precedent?.();
      if (window.YT?.Player) {
        reussir(window.YT);
      } else {
        echouer(new Error("L'API YouTube n'a pas pu être initialisée."));
      }
    };

    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    script.onerror = () => {
      script.remove();
      echouer(new Error("Le lecteur YouTube n'a pas pu être chargé."));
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
  const pretRef = useRef(false);
  const erreurRef = useRef(false);
  const attenteRef = useRef<number | null>(null);
  const callbackRef = useRef(options.onPlaybackStarted);

  const [status, setStatus] = useState<PlayerStatus>('idle');
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    callbackRef.current = options.onPlaybackStarted;
  }, [options.onPlaybackStarted]);

  const effacerAttente = useCallback(() => {
    if (attenteRef.current !== null) {
      window.clearTimeout(attenteRef.current);
      attenteRef.current = null;
    }
  }, []);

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
      effacerAttente();
      playerRef.current?.destroy();
      playerRef.current = null;
      pretRef.current = false;
    },
    [effacerAttente],
  );

  const preparer = useCallback(
    async (extrait: ExtraitAudio) => {
      extraitRef.current = extrait;
      bornesRef.current = { debutSec: extrait.debutSec, finSec: extrait.finSec };
      demandeLectureRef.current = false;
      setPlaying(false);
      setCurrentTime(extrait.debutSec);
      setStatus('loading');

      if (erreurRef.current) {
        effacerAttente();
        playerRef.current?.destroy();
        playerRef.current = null;
        pretRef.current = false;
        erreurRef.current = false;
      }

      try {
        const YT = await loadIframeApi();
        const host = hostRef.current;
        if (!host) {
          erreurRef.current = true;
          setStatus('error');
          return;
        }

        const iframeExistant = host.querySelector('iframe');
        const lecteurExistant = playerRef.current;

        if (lecteurExistant && !pretRef.current) {
          // Le lecteur est encore en cours d'initialisation : onReady lira la dernière extrait.
          return;
        }

        if (lecteurExistant && iframeExistant && host.isConnected) {
          lecteurExistant.cueVideoById({
            videoId: extrait.videoId,
            startSeconds: extrait.debutSec,
            endSeconds: extrait.finSec,
          });
          setStatus('ready');
          return;
        }

        effacerAttente();
        lecteurExistant?.destroy();
        playerRef.current = null;
        pretRef.current = false;

        const cible = document.createElement('div');
        host.appendChild(cible);

        const lecteur = new YT.Player(cible, {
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
              effacerAttente();
              pretRef.current = true;
              erreurRef.current = false;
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
              } else if (event.data === YT.PlayerState.CUED) {
                setStatus('ready');
                setPlaying(false);
              } else {
                demandeLectureRef.current = false;
                setPlaying(false);
                syncTime();
              }
            },
            onError: () => {
              effacerAttente();
              pretRef.current = false;
              erreurRef.current = true;
              setStatus('error');
              setPlaying(false);
            },
          },
        });

        playerRef.current = lecteur;
        attenteRef.current = window.setTimeout(() => {
          if (playerRef.current === lecteur && !pretRef.current) {
            erreurRef.current = true;
            setStatus('error');
          }
        }, DELAI_PRET_MS);
      } catch {
        effacerAttente();
        erreurRef.current = true;
        setStatus('error');
        setPlaying(false);
      }
    },
    [effacerAttente, syncTime],
  );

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

  return {
    hostRef,
    status,
    playing,
    currentTime,
    preparer,
    play,
    pause,
    seek,
  };
}
