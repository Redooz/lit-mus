import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { BlindPlayer } from '../../components/BlindPlayer';
import { MiniFiche } from '../../components/MiniFiche';
import { EPOQUES, EPOQUE_BY_ID, REPERTOIRE } from '../../data/repertoire';
import { dureeExtraitEffective } from '../../lib/quiz';
import type { EpoqueId, Oeuvre } from '../../types/domain';

type Filtre = EpoqueId | 'toutes';

function normaliser(texte: string): string {
  return texte
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/oe/g, 'o')
    .replace(/ae/g, 'a');
}

const FILTRES: { id: Filtre; label: string }[] = [
  { id: 'toutes', label: 'Toutes' },
  ...EPOQUES.map((epoque) => ({ id: epoque.id as Filtre, label: epoque.label })),
];

export function RepertoirePanel() {
  const [filtre, setFiltre] = useState<Filtre>('toutes');
  const [recherche, setRecherche] = useState('');
  const [selection, setSelection] = useState<Oeuvre | null>(null);
  const panneauRef = useRef<HTMLDivElement>(null);
  const titreRef = useRef<HTMLHeadingElement>(null);
  const carteRef = useRef<HTMLButtonElement | null>(null);
  const fermetureRef = useRef(false);

  useEffect(() => {
    if (selection) {
      panneauRef.current?.scrollIntoView?.({ block: 'start' });
      titreRef.current?.focus();
    } else if (fermetureRef.current) {
      fermetureRef.current = false;
      carteRef.current?.focus();
    }
  }, [selection]);

  const visibles = useMemo(() => {
    const requete = normaliser(recherche.trim());
    return REPERTOIRE.filter((oeuvre) => {
      const bonneEpoque = filtre === 'toutes' || oeuvre.epoque === filtre;
      const correspond =
        requete === '' ||
        normaliser(`${oeuvre.titre} ${oeuvre.compositeur}`).includes(requete);
      return bonneEpoque && correspond;
    });
  }, [filtre, recherche]);

  return (
    <section aria-labelledby="titre-repertoire" className="space-y-6">
      <div>
        <h2 id="titre-repertoire" className="font-display text-4xl leading-none text-ink">
          Répertoire
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
          Les {REPERTOIRE.length} œuvres du programme, avec leur mini-fiche et une écoute libre
          pour réviser hors des exercices.
        </p>
      </div>

      <div className="space-y-3">
        <label className="relative block">
          <span className="sr-only">Rechercher une œuvre ou un compositeur</span>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
            aria-hidden
          />
          <input
            type="search"
            value={recherche}
            onChange={(event) => setRecherche(event.target.value)}
            placeholder="Rechercher une œuvre ou un compositeur…"
            className="w-full rounded-full border border-ink/10 bg-card/80 py-2.5 pl-11 pr-4 text-sm text-ink placeholder:text-ink-soft/70"
          />
        </label>

        <div className="flex flex-wrap gap-2">
          {FILTRES.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={filtre === option.id}
              onClick={() => setFiltre(option.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                filtre === option.id
                  ? 'bg-ink text-paper'
                  : 'border border-ink/10 bg-card/70 text-ink hover:bg-card'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {selection ? (
        <div
          ref={panneauRef}
          className="space-y-4 rounded-[2rem] border border-ink/10 bg-violet-soft/30 p-4 sm:p-6"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-violet">
                Écoute libre
              </p>
              <h3
                ref={titreRef}
                tabIndex={-1}
                className="font-display text-3xl leading-none text-ink focus:outline-none"
              >
                {selection.titre}
              </h3>
              <p className="text-sm font-semibold text-ink-soft">{selection.compositeur}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                fermetureRef.current = true;
                setSelection(null);
              }}
              aria-label="Fermer la fiche"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/10 bg-card text-ink transition hover:bg-white"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>

          <BlindPlayer
            key={selection.id}
            oeuvre={selection}
            etiquette="Écoute libre"
            consigne="Écoute l’œuvre en entier (hors applaudissements), puis relis ses repères."
            debutImposeSec={selection.plageEcoute.debutSec}
            dureeExtraitSec={dureeExtraitEffective(
              selection,
              selection.plageEcoute.finSec - selection.plageEcoute.debutSec,
            )}
            maxEcoutes={null}
          />

          <MiniFiche oeuvre={selection} />
        </div>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2">
        {visibles.map((oeuvre) => {
          const epoque = EPOQUE_BY_ID[oeuvre.epoque];
          const active = selection?.id === oeuvre.id;
          return (
            <button
              key={oeuvre.id}
              type="button"
              data-testid="carte-oeuvre"
              onClick={(event) => {
                carteRef.current = event.currentTarget;
                setSelection(oeuvre);
              }}
              className={`rounded-3xl border p-4 text-left transition ${
                active
                  ? 'border-violet bg-violet-soft/60'
                  : 'border-ink/10 bg-card/70 hover:border-violet/40 hover:bg-card'
              }`}
            >
              <span className="inline-flex rounded-full bg-paper px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-ink-soft">
                {epoque.label}
              </span>
              <span className="mt-2 block text-sm font-bold leading-snug text-ink">
                {oeuvre.titre}
              </span>
              <span className="mt-0.5 block text-xs text-ink-soft">
                {oeuvre.compositeur} · {oeuvre.annee}
              </span>
            </button>
          );
        })}
      </div>

      {visibles.length === 0 ? (
        <p className="rounded-2xl bg-card/70 p-4 text-sm text-ink-soft">
          Aucune œuvre ne correspond à cette recherche.
        </p>
      ) : null}
    </section>
  );
}
