import { CalendarDays, Lightbulb, ListMusic, Music2, Tags } from 'lucide-react';
import { CATEGORIE_BY_ID, EPOQUE_BY_ID } from '../data/repertoire';
import { Oeuvre } from '../types/domain';

interface MiniFicheProps {
  oeuvre: Oeuvre;
}

export function MiniFiche({ oeuvre }: MiniFicheProps) {
  const epoque = EPOQUE_BY_ID[oeuvre.epoque];
  const categorie = CATEGORIE_BY_ID[oeuvre.categorieId];

  return (
    <section
      aria-label={`Mini-fiche : ${oeuvre.titre}`}
      className="overflow-hidden rounded-[2rem] border border-ink/10 bg-card shadow-[0_18px_44px_-30px_rgba(16,48,64,0.5)]"
    >
      <div className="border-b border-ink/10 bg-violet-soft/50 p-6 sm:p-7">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-violet">
          <Music2 className="h-4 w-4" aria-hidden />
          Mini-fiche
        </p>
        <h3 className="mt-2 font-display text-4xl leading-[0.95] text-ink">{oeuvre.titre}</h3>
        <p className="mt-1 text-sm font-semibold text-ink-soft">
          {oeuvre.compositeur} · {oeuvre.annee}
        </p>
      </div>

      <div className="grid gap-3 p-6 sm:grid-cols-2 sm:p-7">
        <div className="rounded-2xl bg-jaune-soft/70 px-4 py-3">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-ink-soft">
            <CalendarDays className="h-4 w-4" aria-hidden />
            Époque
          </p>
          <p className="mt-1 text-sm font-bold text-ink">{epoque.label}</p>
          <p className="text-xs text-ink-soft">{epoque.periode}</p>
        </div>
        <div className="rounded-2xl bg-teal-soft/70 px-4 py-3">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-ink-soft">
            <Tags className="h-4 w-4" aria-hidden />
            Catégorie stylistique
          </p>
          <p className="mt-1 text-sm font-bold text-ink">{categorie.label}</p>
        </div>
      </div>

      <div className="px-6 pb-6 sm:px-7 sm:pb-7">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-ink-soft">
          <ListMusic className="h-4 w-4" aria-hidden />
          Repères d’écoute
        </p>
        <ul className="mt-2 space-y-2 text-sm leading-relaxed text-ink">
          {oeuvre.reperesEcoute.map((repere) => (
            <li key={repere} className="flex gap-2">
              <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
              {repere}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex gap-3 rounded-2xl bg-paper/70 px-4 py-3">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-violet" aria-hidden />
          <p className="text-sm leading-relaxed text-ink-soft">{oeuvre.noteCours}</p>
        </div>
      </div>
    </section>
  );
}
