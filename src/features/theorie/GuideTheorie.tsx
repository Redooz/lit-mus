import { ArrowLeftRight, BookOpen, Palette, Sparkles, Tags } from 'lucide-react';
import {
  FICHES_COURANTS,
  FICHES_EPOQUES,
  FICHE_BY_ID,
  NOTIONS_TRANSVERSALES,
} from '../../data/theorie';
import type { FicheTheorie, TypeFiche } from '../../types/domain';

const LABEL_TYPE: Record<TypeFiche, string> = {
  epoque: 'Époque',
  courant: 'Courant',
  notion: 'Notion transversale',
};

interface GuideTheorieProps {
  ficheId: string;
  onSelect: (id: string) => void;
}

export function GuideTheorie({ ficheId, onSelect }: GuideTheorieProps) {
  const fiche = FICHE_BY_ID[ficheId] ?? FICHES_EPOQUES[0];

  return (
    <div className="grid gap-4 sm:grid-cols-[240px_1fr]">
      <nav
        aria-label="Fiches de théorie"
        className="rounded-3xl border border-ink/10 bg-card/70 p-3 sm:self-start"
      >
        <p className="px-2 pt-1 text-xs font-bold uppercase tracking-wide text-ink-soft">
          Époques
        </p>
        <ul className="mt-2 space-y-1">
          {FICHES_EPOQUES.map((epoque) => {
            const courants = FICHES_COURANTS.filter(
              (courant) => courant.parentId === epoque.id,
            );
            return (
              <li key={epoque.id}>
                <BoutonFiche
                  fiche={epoque}
                  actif={epoque.id === fiche.id}
                  onSelect={onSelect}
                />
                {courants.length ? (
                  <ul className="ml-3 border-l border-ink/10 pl-2">
                    {courants.map((courant) => (
                      <li key={courant.id}>
                        <BoutonFiche
                          fiche={courant}
                          actif={courant.id === fiche.id}
                          onSelect={onSelect}
                        />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>

        <p className="px-2 pt-4 text-xs font-bold uppercase tracking-wide text-ink-soft">
          Notions transversales
        </p>
        <ul className="mt-2 space-y-1">
          {NOTIONS_TRANSVERSALES.map((notion) => (
            <li key={notion.id}>
              <BoutonFiche fiche={notion} actif={notion.id === fiche.id} onSelect={onSelect} />
            </li>
          ))}
        </ul>
      </nav>

      <FicheDetail fiche={fiche} />
    </div>
  );
}

function BoutonFiche({
  fiche,
  actif,
  onSelect,
}: {
  fiche: FicheTheorie;
  actif: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(fiche.id)}
      aria-current={actif ? 'true' : undefined}
      className={`w-full rounded-xl px-2.5 py-2 text-left text-sm font-semibold transition ${
        actif ? 'bg-violet text-white' : 'text-ink hover:bg-violet-soft/60'
      }`}
    >
      {fiche.titre}
    </button>
  );
}

function FicheDetail({ fiche }: { fiche: FicheTheorie }) {
  return (
    <article
      id={`fiche-${fiche.id}`}
      tabIndex={-1}
      className="overflow-hidden rounded-[2rem] border border-ink/10 bg-card shadow-[0_18px_44px_-30px_rgba(16,48,64,0.5)] focus:outline-none"
    >
      <header className="border-b border-ink/10 bg-violet-soft/50 p-5 sm:p-6">
        <p className="text-xs font-bold uppercase tracking-wide text-violet">
          {LABEL_TYPE[fiche.type]}
        </p>
        <h3 className="mt-1 font-display text-4xl leading-none text-ink">{fiche.titre}</h3>
      </header>

      <div className="space-y-5 p-5 sm:p-6">
        <section>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-ink-soft">
            <BookOpen className="h-4 w-4" aria-hidden />
            Contexte
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink">{fiche.contexte}</p>
        </section>

        <section>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-ink-soft">
            <Sparkles className="h-4 w-4" aria-hidden />
            Esthétique
          </p>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink">
            {fiche.esthetique.map((trait) => (
              <li key={trait} className="flex gap-2">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
                {trait}
              </li>
            ))}
          </ul>
        </section>

        <div className="flex gap-3 rounded-2xl bg-jaune-soft/70 px-4 py-3">
          <Palette className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden />
          <p className="text-sm leading-relaxed text-ink">
            <strong className="font-bold">Dans les autres arts :</strong> {fiche.autresArts}
          </p>
        </div>

        <section>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-ink-soft">
            <ArrowLeftRight className="h-4 w-4" aria-hidden />
            À comparer
          </p>
          <ul className="mt-2 space-y-2">
            {fiche.comparaisons.map((comparaison) => (
              <li
                key={comparaison.titre}
                className="rounded-2xl bg-teal-soft/60 px-4 py-3 text-sm leading-relaxed text-ink"
              >
                <strong className="font-bold">{comparaison.titre} :</strong>{' '}
                {comparaison.texte}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-ink-soft">
            <Tags className="h-4 w-4" aria-hidden />
            Exemples
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {fiche.exemples.map((exemple) => (
              <li
                key={exemple}
                className="rounded-full border border-ink/10 bg-white/70 px-3 py-1.5 text-xs font-semibold text-ink"
              >
                {exemple}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
