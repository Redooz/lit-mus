import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Ear, LoaderCircle, Pause, Play, RotateCcw, Shuffle, TriangleAlert } from 'lucide-react';
import { Oeuvre } from '../types/domain';
import { dureeExtraitEffective, formatTime, pickRandomStart } from '../lib/quiz';
import { excerptElapsed, hasReachedEnd } from '../lib/player';
import { consumeListen, createListenBudget, listensLeft } from '../lib/listenBudget';
import { useYoutubePlayer } from '../hooks/useYoutubePlayer';

const DUREE_EXTRAIT_PAR_DEFAUT = 45;
const TOLERANCE_DEBUT_SEC = 1;

// Hauteurs décoratives stables : la forme d'onde ne révèle aucune information sur l'œuvre.
const BARRES = Array.from({ length: 44 }, (_, index) => {
  const vague = Math.sin(index * 0.7) * 0.35 + Math.sin(index * 0.23) * 0.3;
  return 30 + Math.round(Math.abs(vague) * 70);
});

interface BlindPlayerProps {
  oeuvre: Oeuvre;
  consigne?: string;
  dureeExtraitSec?: number;
  maxEcoutes?: number | null;
  debutImposeSec?: number;
  etiquette?: string;
  onNext?: () => void;
}

export function BlindPlayer({
  oeuvre,
  consigne = 'Écoute l’extrait à l’aveugle, puis identifie l’œuvre, son époque et sa catégorie stylistique.',
  dureeExtraitSec = DUREE_EXTRAIT_PAR_DEFAUT,
  maxEcoutes = null,
  debutImposeSec,
  etiquette = 'Écoute à l’aveugle',
  onNext,
}: BlindPlayerProps) {
  const [budget, setBudget] = useState(() =>
    maxEcoutes === null ? null : createListenBudget(maxEcoutes),
  );

  const dureeExtrait = useMemo(
    () => dureeExtraitEffective(oeuvre, dureeExtraitSec),
    [oeuvre, dureeExtraitSec],
  );
  const debutAleatoire = useMemo(
    () => pickRandomStart(oeuvre, dureeExtrait),
    [oeuvre, dureeExtrait],
  );
  const debutSec = debutImposeSec ?? debutAleatoire;
  const finSec = debutSec + dureeExtrait;
  const bornesRef = useRef({ debutSec, finSec });
  bornesRef.current = { debutSec, finSec };

  const surLectureDemarree = useCallback((positionSec: number) => {
    const bornes = bornesRef.current;
    const depuisLeDebut = positionSec <= bornes.debutSec + TOLERANCE_DEBUT_SEC;
    if (!depuisLeDebut && !hasReachedEnd(positionSec, bornes.finSec)) {
      return;
    }
    setBudget((actuel) => (actuel ? (consumeListen(actuel) ?? actuel) : actuel));
  }, []);

  const { hostRef, status, playing, currentTime, preparer, play, pause, seek } =
    useYoutubePlayer({ onPlaybackStarted: surLectureDemarree });

  const ecoule = excerptElapsed(currentTime, debutSec, dureeExtrait);
  const restantes = budget ? listensLeft(budget) : null;
  const epuise = budget !== null && restantes === 0;
  const pret = status === 'ready';
  const ecouteControlee = maxEcoutes !== null;
  const peutReprendre =
    epuise && currentTime > debutSec + TOLERANCE_DEBUT_SEC && !hasReachedEnd(currentTime, finSec);

  useEffect(() => {
    setBudget(maxEcoutes === null ? null : createListenBudget(maxEcoutes));
  }, [oeuvre.id, maxEcoutes]);

  useEffect(() => {
    void preparer({ videoId: oeuvre.youtubeId, debutSec, finSec });
  }, [preparer, oeuvre.youtubeId, debutSec, finSec]);

  function relancerExtrait() {
    void preparer({ videoId: oeuvre.youtubeId, debutSec, finSec });
  }

  function basculerLecture() {
    if (playing) {
      pause();
      return;
    }
    if (status === 'error') {
      relancerExtrait();
      return;
    }
    if ((epuise && !peutReprendre) || !pret) {
      return;
    }
    play();
  }

  return (
    <article className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-card p-6 shadow-[0_24px_60px_-32px_rgba(16,48,64,0.55)] sm:p-8">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-rose/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-16 h-48 w-48 rounded-full bg-teal/20 blur-3xl"
      />

      <div
        ref={hostRef}
        aria-hidden
        inert
        className="pointer-events-none absolute left-0 top-0 h-px w-px overflow-hidden opacity-0"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-rose-soft px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink">
          <Ear className="h-4 w-4" aria-hidden />
          {etiquette}
        </span>
        <span className="rounded-full border border-ink/10 bg-white/60 px-3 py-1 text-xs font-semibold text-ink-soft">
          {budget === null
            ? 'Écoutes illimitées'
            : `${restantes} écoute${restantes === 1 ? '' : 's'} restante${restantes === 1 ? '' : 's'}`}
        </span>
      </div>

      <p className="relative mt-5 max-w-xl text-pretty text-sm leading-relaxed text-ink-soft">
        {consigne}
      </p>

      <div className="relative mt-6 flex h-24 items-end gap-1" aria-hidden>
        {BARRES.map((hauteur, index) => {
          const progression = ecoule / dureeExtrait;
          const actif = index / BARRES.length <= progression;
          return (
            <span
              key={index}
              className={`flex-1 rounded-full transition-colors duration-150 ${
                actif ? 'bg-violet' : 'bg-violet/20'
              }`}
              style={{ height: `${hauteur}%` }}
            />
          );
        })}
      </div>

      <div className="relative mt-5 flex items-center gap-4">
        <button
          type="button"
          onClick={basculerLecture}
          disabled={epuise && !peutReprendre}
          aria-label={playing ? 'Mettre en pause' : 'Lire l’extrait'}
          className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-rose text-white shadow-lg shadow-rose/30 transition hover:scale-105 hover:bg-rose/90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {!pret && status === 'loading' ? (
            <LoaderCircle className="h-7 w-7 animate-spin" aria-hidden />
          ) : playing ? (
            <Pause className="h-7 w-7" aria-hidden />
          ) : (
            <Play className="ml-1 h-7 w-7" aria-hidden />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <input
            type="range"
            min={0}
            max={dureeExtrait}
            step={1}
            value={Math.round(ecoule)}
            onChange={(event) => seek(Number(event.target.value))}
            disabled={!pret || epuise || ecouteControlee}
            aria-label="Position dans l’extrait"
            className="w-full"
          />
          <div className="mt-1 flex justify-between text-xs font-semibold tabular-nums text-ink-soft">
            <span>{formatTime(ecoule)}</span>
            <span>{formatTime(dureeExtrait)}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => seek(0)}
          disabled={!pret || epuise || ecouteControlee}
          aria-label="Revenir au début de l’extrait"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/10 bg-white/70 text-ink transition hover:bg-white disabled:opacity-40"
        >
          <RotateCcw className="h-5 w-5" aria-hidden />
        </button>
      </div>

      <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-xs font-medium text-ink-soft">
          {status === 'error'
            ? 'Le lecteur YouTube n’a pas pu démarrer. Appuie sur lecture pour réessayer.'
            : playing
              ? 'Lecture en cours…'
              : epuise
                ? 'Nombre d’écoutes atteint pour cet extrait.'
                : pret
                  ? 'Extrait prêt à être réécouté.'
                  : 'Le lecteur se prépare…'}
        </p>

        {onNext ? (
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-sm font-semibold text-ink transition hover:bg-white"
          >
            <Shuffle className="h-4 w-4" aria-hidden />
            Autre extrait
          </button>
        ) : null}
      </div>

      {status === 'error' ? (
        <div className="relative mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-rose-soft px-3 py-2 text-xs font-semibold text-ink">
          <TriangleAlert className="h-4 w-4" aria-hidden />
          Vérifie ta connexion Internet, puis réessaie.
          <button
            type="button"
            onClick={relancerExtrait}
            className="rounded-full bg-ink px-3 py-1 text-paper transition hover:bg-ink/90"
          >
            Réessayer
          </button>
        </div>
      ) : null}
    </article>
  );
}
