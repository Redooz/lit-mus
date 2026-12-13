import { useRef, useState } from 'react';
import { BookOpenCheck, ListChecks } from 'lucide-react';
import { GuideTheorie } from './GuideTheorie';
import { QuizTheorie } from './QuizTheorie';
import {
  ecrireScores,
  effacerScores,
  enregistrerMeilleurScore,
  lireScores,
  type ScoresTheorie,
  type StockageLocal,
} from '../../lib/theorie';
import type { ThemeTheorie } from '../../types/domain';

type Onglet = 'fiches' | 'quiz';

function stockageLocal(): StockageLocal | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function TheoriePanel() {
  const [onglet, setOnglet] = useState<Onglet>('fiches');
  const [ficheId, setFicheId] = useState('baroque');
  const [scores, setScores] = useState<ScoresTheorie>(() => {
    const stockage = stockageLocal();
    return stockage ? lireScores(stockage) : {};
  });
  const contenuRef = useRef<HTMLDivElement>(null);

  function voirFiche(id: string) {
    setFicheId(id);
    setOnglet('fiches');
    contenuRef.current?.scrollIntoView?.({ block: 'start' });
  }

  function enregistrerScore(theme: ThemeTheorie, points: number, total: number) {
    setScores((actuels) => {
      const suivants = enregistrerMeilleurScore(actuels, theme, points, total);
      const stockage = stockageLocal();
      if (stockage) {
        try {
          ecrireScores(stockage, suivants);
        } catch {
          // Le stockage peut être indisponible (navigation privée) : le score reste en mémoire.
        }
      }
      return suivants;
    });
  }

  function reinitialiserScores() {
    const stockage = stockageLocal();
    if (stockage) {
      try {
        effacerScores(stockage);
      } catch {
        // Rien à effacer si le stockage est indisponible.
      }
    }
    setScores({});
  }

  return (
    <section aria-labelledby="titre-theorie" className="space-y-6">
      <div>
        <h2 id="titre-theorie" className="font-display text-4xl leading-none text-ink">
          Théorie
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
          Le guide d’examen en fiches, puis un quiz par thème pour vérifier les notions :
          contexte, esthétique, comparaisons et exemples.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setOnglet('fiches')}
          aria-pressed={onglet === 'fiches'}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
            onglet === 'fiches'
              ? 'bg-ink text-paper'
              : 'border border-ink/10 bg-card/70 text-ink hover:bg-card'
          }`}
        >
          <BookOpenCheck className="h-4 w-4" aria-hidden />
          Fiches
        </button>
        <button
          type="button"
          onClick={() => setOnglet('quiz')}
          aria-pressed={onglet === 'quiz'}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
            onglet === 'quiz'
              ? 'bg-ink text-paper'
              : 'border border-ink/10 bg-card/70 text-ink hover:bg-card'
          }`}
        >
          <ListChecks className="h-4 w-4" aria-hidden />
          Quiz
        </button>
        <span className="ml-auto text-xs font-semibold text-ink-soft">
          18 fiches · 60 questions
        </span>
      </div>

      <div ref={contenuRef}>
        {onglet === 'fiches' ? (
          <GuideTheorie ficheId={ficheId} onSelect={setFicheId} />
        ) : (
          <QuizTheorie
            scores={scores}
            onVoirFiche={voirFiche}
            onEnregistrer={enregistrerScore}
            onEffacerScores={reinitialiserScores}
          />
        )}
      </div>
    </section>
  );
}
