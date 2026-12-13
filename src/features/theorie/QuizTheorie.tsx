import { useEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { QuestionChoix } from '../../components/QuestionChoix';
import { EPOQUES } from '../../data/repertoire';
import {
  choisirQuestions,
  estCorrecte,
  NOMBRE_QUESTIONS_QUIZ,
  pourcentage,
  type ScoreTheorie,
  type ScoresTheorie,
} from '../../lib/theorie';
import type { QuestionTheorie, ThemeTheorie } from '../../types/domain';

interface QuizTheorieProps {
  scores: ScoresTheorie;
  onVoirFiche: (ficheId: string) => void;
  onEnregistrer: (theme: ThemeTheorie, points: number, total: number) => void;
  onEffacerScores: () => void;
}

const THEMES_QUIZ: { id: ThemeTheorie; label: string; sousTitre: string }[] = [
  ...EPOQUES.map((epoque) => ({
    id: epoque.id,
    label: epoque.label,
    sousTitre: epoque.periode,
  })),
  { id: 'mixte', label: 'Mixte', sousTitre: 'Toutes les époques' },
];

function texteScore(score?: ScoreTheorie): string {
  if (!score) {
    return 'Pas encore de score';
  }
  return `${score.points} / ${score.total} · ${pourcentage(score.points, score.total)} %`;
}

function mentionQuiz(points: number, total: number): string {
  const pct = pourcentage(points, total);
  if (pct >= 90) return 'Excellent, la théorie est solide.';
  if (pct >= 70) return 'Bonne maîtrise, quelques notions à revoir.';
  if (pct >= 50) return 'Les bases sont là : relis les fiches des questions manquées.';
  return 'À retravailler : commence par le Guide, puis rejoue ce thème.';
}

export function QuizTheorie({
  scores,
  onVoirFiche,
  onEnregistrer,
  onEffacerScores,
}: QuizTheorieProps) {
  const [theme, setTheme] = useState<ThemeTheorie | null>(null);
  const [questions, setQuestions] = useState<QuestionTheorie[]>([]);
  const [index, setIndex] = useState(0);
  const [selection, setSelection] = useState<string | null>(null);
  const [revele, setRevele] = useState(false);
  const [points, setPoints] = useState(0);
  const [termine, setTermine] = useState(false);
  const [confirmeEffacement, setConfirmeEffacement] = useState(false);
  const correctionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (revele) {
      correctionRef.current?.focus();
    }
  }, [revele]);

  function demarrer(themeChoisi: ThemeTheorie) {
    setTheme(themeChoisi);
    setQuestions(choisirQuestions(themeChoisi, NOMBRE_QUESTIONS_QUIZ));
    setIndex(0);
    setSelection(null);
    setRevele(false);
    setPoints(0);
    setTermine(false);
  }

  function verifier() {
    if (!selection || revele) {
      return;
    }
    setRevele(true);
    if (estCorrecte(questions[index], selection)) {
      setPoints((actuels) => actuels + 1);
    }
  }

  function suivant() {
    if (!theme) {
      return;
    }
    if (index + 1 >= questions.length) {
      onEnregistrer(theme, points, questions.length);
      setTermine(true);
      return;
    }
    setIndex((actuel) => actuel + 1);
    setSelection(null);
    setRevele(false);
  }

  function changerDeTheme() {
    setTheme(null);
    setQuestions([]);
    setTermine(false);
  }

  if (!theme) {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="font-display text-4xl leading-none text-ink">Quiz théorique</h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
              Choisis un thème : dix questions à choix multiples, correction immédiate et lien
              vers la fiche correspondante.
            </p>
          </div>
          {Object.keys(scores).length > 0 ? (
            <button
              type="button"
              onClick={() => {
                if (confirmeEffacement) {
                  onEffacerScores();
                  setConfirmeEffacement(false);
                } else {
                  setConfirmeEffacement(true);
                }
              }}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                confirmeEffacement
                  ? 'border-rose bg-rose-soft text-ink'
                  : 'border-ink/10 bg-white/60 text-ink-soft hover:bg-white'
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden />
              {confirmeEffacement ? 'Confirmer l’effacement' : 'Effacer mes scores'}
            </button>
          ) : null}
        </div>

        <ul className="grid gap-3 sm:grid-cols-2">
          {THEMES_QUIZ.map((option) => (
            <li key={option.id}>
              <button
                type="button"
                onClick={() => demarrer(option.id)}
                className="h-full w-full rounded-3xl border border-ink/10 bg-card/80 p-5 text-left transition hover:border-violet/50 hover:bg-card"
              >
                <span className="flex items-start justify-between gap-3">
                  <span>
                    <span className="block text-sm font-bold text-ink">{option.label}</span>
                    <span className="block text-xs text-ink-soft">{option.sousTitre}</span>
                  </span>
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-violet" aria-hidden />
                </span>
                <span className="mt-3 block rounded-full bg-paper px-3 py-1 text-xs font-semibold text-ink-soft">
                  {texteScore(scores[option.id])}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const question = questions[index];
  const themeLabel = THEMES_QUIZ.find((option) => option.id === theme)?.label ?? theme;

  if (termine) {
    const pct = pourcentage(points, questions.length);
    return (
      <div className="space-y-4">
        <div
          role="status"
          className="rounded-[2rem] border border-ink/10 bg-jaune-soft/80 p-6 sm:p-8"
        >
          <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-ink-soft">
            <Sparkles className="h-4 w-4" aria-hidden />
            Quiz terminé · {themeLabel}
          </h3>
          <p className="mt-1 font-display text-5xl leading-none text-ink">
            {points} / {questions.length}
          </p>
          <p className="mt-1 text-lg font-bold text-ink">{pct} %</p>
          <p className="mt-1 max-w-xl text-sm text-ink-soft">
            {mentionQuiz(points, questions.length)}
          </p>
          <p className="mt-2 text-xs font-semibold text-ink-soft">
            Meilleur score pour ce thème : {texteScore(scores[theme])}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => demarrer(theme)}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-paper transition hover:bg-ink/90"
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
              Rejouer ce thème
            </button>
            <button
              type="button"
              onClick={changerDeTheme}
              className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-white"
            >
              Changer de thème
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!question) {
    return null;
  }

  const bonneReponse = revele && selection ? estCorrecte(question, selection) : false;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-ink-soft">{themeLabel}</p>
          <h3 className="font-display text-3xl leading-none text-ink">
            Question {index + 1} / {questions.length}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-ink/10 bg-card/70 px-3 py-1.5 text-xs font-semibold text-ink-soft">
            {points} point{points === 1 ? '' : 's'}
          </span>
          <button
            type="button"
            onClick={changerDeTheme}
            className="rounded-full border border-ink/10 bg-white/60 px-3 py-1.5 text-xs font-semibold text-ink-soft transition hover:bg-white"
          >
            Changer de thème
          </button>
        </div>
      </div>

      <div
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={questions.length}
        aria-valuenow={index + 1}
        aria-label="Progression du quiz"
        className="h-2 overflow-hidden rounded-full bg-card/70"
      >
        <div
          className="h-full rounded-full bg-violet transition-all"
          style={{ width: `${((index + 1) / questions.length) * 100}%` }}
        />
      </div>

      <QuestionChoix
        numero={index + 1}
        intitule={question.intitule}
        name={`theorie-${question.id}`}
        options={question.options}
        valeur={selection}
        onChange={setSelection}
        bonneReponseId={question.bonneReponseId}
        revele={revele}
      />

      {revele ? (
        <div
          ref={correctionRef}
          role="status"
          tabIndex={-1}
          className={`rounded-2xl px-4 py-3 focus:outline-none ${
            bonneReponse ? 'bg-teal-soft/70' : 'bg-rose-soft/80'
          }`}
        >
          <p className="flex items-center gap-2 text-sm font-bold text-ink">
            {bonneReponse ? (
              <CheckCircle2 className="h-4 w-4" aria-hidden />
            ) : (
              <XCircle className="h-4 w-4" aria-hidden />
            )}
            {bonneReponse ? 'Bonne réponse.' : 'Réponse incorrecte.'}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">{question.explication}</p>
          <button
            type="button"
            onClick={() => onVoirFiche(question.ficheId)}
            className="mt-2 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-3 py-1.5 text-xs font-bold text-ink transition hover:bg-white"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden />
            Voir la fiche
          </button>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-semibold text-ink-soft">
          {selection ? 'Prête à vérifier.' : 'Choisis une réponse.'}
        </p>
        {revele ? (
          <button
            type="button"
            onClick={suivant}
            className="inline-flex items-center gap-2 rounded-full bg-rose px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-rose/25 transition hover:bg-rose/90"
          >
            {index + 1 >= questions.length ? 'Voir mon score' : 'Question suivante'}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        ) : (
          <button
            type="button"
            onClick={verifier}
            aria-disabled={!selection}
            className="inline-flex items-center gap-2 rounded-full bg-rose px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-rose/25 transition hover:bg-rose/90 aria-disabled:cursor-not-allowed aria-disabled:opacity-40"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden />
            Vérifier
          </button>
        )}
      </div>
    </div>
  );
}
