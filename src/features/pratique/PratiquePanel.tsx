import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { BlindPlayer } from '../../components/BlindPlayer';
import { MiniFiche } from '../../components/MiniFiche';
import { QuestionChoix } from '../../components/QuestionChoix';
import { buildExtraitQuiz, evaluateReponse, pickNextPracticeOeuvre } from '../../lib/quiz';
import type { ExtraitQuiz, ReponseExtrait, ResultatExtrait } from '../../types/domain';

const DUREE_EXTRAIT_SEC = 45;

function messageScore(points: number): string {
  if (points === 3) return 'Parfait, tu as tout reconnu.';
  if (points === 2) return 'Très bien, un seul détail à revoir.';
  if (points === 1) return 'Une bonne réponse : la mini-fiche t’aide à fixer les repères.';
  return 'Pas encore : lis la mini-fiche, puis réessaie un autre extrait.';
}

export function PratiquePanel() {
  const [quiz, setQuiz] = useState<ExtraitQuiz>(() =>
    buildExtraitQuiz(pickNextPracticeOeuvre(null), DUREE_EXTRAIT_SEC),
  );
  const [reponses, setReponses] = useState<ReponseExtrait>({});
  const [resultat, setResultat] = useState<ResultatExtrait | null>(null);
  const [serie, setSerie] = useState({ extraits: 0, points: 0, total: 0 });
  const titreRef = useRef<HTMLHeadingElement>(null);
  const resultatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (resultat) {
      resultatRef.current?.focus();
    }
  }, [resultat]);

  const complet = Boolean(reponses.oeuvreId && reponses.epoqueId && reponses.categorieId);

  function repondre(champ: keyof ReponseExtrait, valeur: string) {
    if (resultat) {
      return;
    }
    setReponses((actuelles) => ({ ...actuelles, [champ]: valeur }));
  }

  function verifier() {
    if (!complet || resultat) {
      return;
    }
    const evaluation = evaluateReponse(quiz, reponses);
    setResultat(evaluation);
    setSerie((actuelle) => ({
      extraits: actuelle.extraits + 1,
      points: actuelle.points + evaluation.points,
      total: actuelle.total + 3,
    }));
  }

  function extraitSuivant() {
    const prochaine = pickNextPracticeOeuvre(quiz.oeuvre.id);
    setQuiz(buildExtraitQuiz(prochaine, DUREE_EXTRAIT_SEC));
    setReponses({});
    setResultat(null);
    titreRef.current?.focus();
  }

  function reinitialiserSerie() {
    setSerie({ extraits: 0, points: 0, total: 0 });
  }

  return (
    <section aria-labelledby="titre-pratique" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            ref={titreRef}
            id="titre-pratique"
            tabIndex={-1}
            className="font-display text-4xl leading-none text-ink focus:outline-none"
          >
            Mode Pratique
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
            Réécoute autant de fois que tu veux, sans pression. Réponds aux trois questions,
            puis vérifie : la mini-fiche apparaît avec les repères du cours.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-ink/10 bg-card/70 px-3 py-1.5 text-xs font-semibold text-ink-soft">
            Série : {serie.extraits} extrait{serie.extraits === 1 ? '' : 's'} · {serie.points} /{' '}
            {serie.total} pts
          </span>
          {serie.extraits > 0 ? (
            <button
              type="button"
              onClick={reinitialiserSerie}
              aria-label="Réinitialiser la série"
              className="grid h-8 w-8 place-items-center rounded-full border border-ink/10 bg-card/70 text-ink-soft transition hover:bg-card"
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
            </button>
          ) : null}
        </div>
      </div>

      <BlindPlayer
        key={`${quiz.oeuvre.id}-${quiz.debutSec}`}
        oeuvre={quiz.oeuvre}
        debutImposeSec={quiz.debutSec}
        dureeExtraitSec={quiz.dureeExtraitSec}
        maxEcoutes={null}
      />

      <div className="space-y-3">
        <QuestionChoix
          numero={1}
          intitule="Quelle est cette œuvre ?"
          name="pratique-oeuvre"
          options={quiz.questionOeuvre.options}
          valeur={reponses.oeuvreId ?? null}
          onChange={(id) => repondre('oeuvreId', id)}
          bonneReponseId={quiz.questionOeuvre.bonneReponseId}
          revele={Boolean(resultat)}
        />
        <QuestionChoix
          numero={2}
          intitule="À quelle époque appartient-elle ?"
          name="pratique-epoque"
          options={quiz.questionEpoque.options}
          valeur={reponses.epoqueId ?? null}
          onChange={(id) => repondre('epoqueId', id)}
          bonneReponseId={quiz.questionEpoque.bonneReponseId}
          revele={Boolean(resultat)}
        />
        <QuestionChoix
          numero={3}
          intitule="Quelle catégorie stylistique entends-tu ?"
          name="pratique-categorie"
          options={quiz.questionCategorie.options}
          valeur={reponses.categorieId ?? null}
          onChange={(id) => repondre('categorieId', id)}
          bonneReponseId={quiz.questionCategorie.bonneReponseId}
          revele={Boolean(resultat)}
        />
      </div>

      {resultat ? (
        <div className="space-y-4">
          <div
            ref={resultatRef}
            tabIndex={-1}
            className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-ink/10 bg-jaune-soft/80 p-5 focus:outline-none"
          >
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-8 w-8 text-ink" aria-hidden />
              <div>
                <p className="font-display text-3xl leading-none text-ink">
                  {resultat.points} / 3
                </p>
                <p className="mt-0.5 text-sm font-semibold text-ink-soft">
                  {messageScore(resultat.points)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={extraitSuivant}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-paper transition hover:bg-ink/90"
            >
              Extrait suivant
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>

          <MiniFiche oeuvre={quiz.oeuvre} />
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p id="pratique-indice" className="text-xs font-semibold text-ink-soft">
            {complet ? 'Les trois réponses sont prêtes.' : 'Réponds aux trois questions pour vérifier.'}
          </p>
          <button
            type="button"
            onClick={verifier}
            aria-disabled={!complet}
            aria-describedby="pratique-indice"
            className="inline-flex items-center gap-2 rounded-full bg-rose px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-rose/25 transition hover:bg-rose/90 aria-disabled:cursor-not-allowed aria-disabled:opacity-40"
          >
            <Sparkles className="h-4 w-4" aria-hidden />
            Vérifier mes réponses
          </button>
        </div>
      )}
    </section>
  );
}
