import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Clock3, Flag, RotateCcw, X } from 'lucide-react';
import { BlindPlayer } from '../../components/BlindPlayer';
import { MiniFiche } from '../../components/MiniFiche';
import { QuestionChoix } from '../../components/QuestionChoix';
import { buildSimulationSession, formatTime } from '../../lib/quiz';
import { calculerBilan, evaluerSession, mentionBilan } from '../../lib/simulation';
import type { BilanSimulation } from '../../lib/simulation';
import type { ConfigSimulation, EpoqueId, ExtraitQuiz, ReponseExtrait } from '../../types/domain';

type Phase = 'configuration' | 'epreuve' | 'bilan';

const NOMBRES_EXTRAITS = [5, 10, 15, 20] as const;
const DUREES_EXTRAIT = [30, 45, 60] as const;
const ECOUTES_MAX = [1, 2] as const;
const CHRONOS = [null, 30, 60, 90] as const;

const CONFIG_INITIALE: ConfigSimulation = {
  nombreExtraits: 10,
  dureeExtraitSec: 45,
  ecoutesMax: 2,
  chronoReponseSec: null,
};

interface ChoixGroupeProps<T extends string | number | null> {
  legende: string;
  valeurs: readonly T[];
  valeur: T;
  formater: (valeur: T) => string;
  onChange: (valeur: T) => void;
}

function ChoixGroupe<T extends string | number | null>({
  legende,
  valeurs,
  valeur,
  formater,
  onChange,
}: ChoixGroupeProps<T>) {
  return (
    <fieldset>
      <legend className="text-xs font-bold uppercase tracking-wide text-ink-soft">
        {legende}
      </legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {valeurs.map((option) => (
          <button
            key={String(option)}
            type="button"
            aria-pressed={valeur === option}
            onClick={() => onChange(option)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              valeur === option
                ? 'bg-ink text-paper'
                : 'border border-ink/10 bg-white/60 text-ink hover:bg-white'
            }`}
          >
            {formater(option)}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function SimulationPanel() {
  const [config, setConfig] = useState<ConfigSimulation>(CONFIG_INITIALE);
  const [phase, setPhase] = useState<Phase>('configuration');
  const [extraits, setExtraits] = useState<ExtraitQuiz[]>([]);
  const [index, setIndex] = useState(0);
  const [reponses, setReponses] = useState<ReponseExtrait[]>([]);
  const [courante, setCourante] = useState<ReponseExtrait>({});
  const [bilan, setBilan] = useState<BilanSimulation | null>(null);
  const [tempsRestant, setTempsRestant] = useState<number | null>(null);
  const bilanRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (phase === 'bilan') {
      bilanRef.current?.focus();
    }
  }, [phase]);

  const extrait = extraits[index];
  const complet = Boolean(courante.oeuvreId && courante.epoqueId && courante.categorieId);
  const dernier = index + 1 >= extraits.length;

  useEffect(() => {
    if (phase !== 'epreuve' || config.chronoReponseSec === null) {
      setTempsRestant(null);
      return;
    }
    const duree = config.chronoReponseSec;
    const debut = Date.now();
    setTempsRestant(duree);
    const intervalle = window.setInterval(() => {
      const ecoule = Math.floor((Date.now() - debut) / 1000);
      setTempsRestant(Math.max(0, duree - ecoule));
    }, 250);
    return () => window.clearInterval(intervalle);
  }, [phase, index, config.chronoReponseSec]);

  function demarrer() {
    const session = buildSimulationSession(config);
    setExtraits(session);
    setReponses([]);
    setCourante({});
    setIndex(0);
    setBilan(null);
    setPhase('epreuve');
  }

  function valider() {
    if (!complet) {
      return;
    }
    const suivantes = [...reponses];
    suivantes[index] = courante;
    setReponses(suivantes);

    if (dernier) {
      setBilan(calculerBilan(evaluerSession(extraits, suivantes)));
      setPhase('bilan');
    } else {
      setIndex(index + 1);
      setCourante({});
    }
  }

  function nouvelleSimulation() {
    setPhase('configuration');
    setExtraits([]);
    setReponses([]);
    setCourante({});
    setIndex(0);
    setBilan(null);
  }

  if (phase === 'configuration') {
    return (
      <section aria-labelledby="titre-simulation" className="space-y-6">
        <div>
          <h2 id="titre-simulation" className="font-display text-4xl leading-none text-ink">
            Mode Simulation
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
            Une épreuve proche des conditions d’examen : les corrections n’apparaissent qu’au
            bilan final.
          </p>
        </div>

        <div className="space-y-5 rounded-[2rem] border border-ink/10 bg-card p-6 shadow-[0_18px_44px_-30px_rgba(16,48,64,0.5)] sm:p-8">
          <ChoixGroupe
            legende="Nombre d’extraits"
            valeurs={NOMBRES_EXTRAITS}
            valeur={config.nombreExtraits}
            formater={(valeur) => `${valeur}`}
            onChange={(nombreExtraits) => setConfig((actuelle) => ({ ...actuelle, nombreExtraits }))}
          />
          <ChoixGroupe
            legende="Durée de chaque extrait"
            valeurs={DUREES_EXTRAIT}
            valeur={config.dureeExtraitSec}
            formater={(valeur) => `${valeur} s`}
            onChange={(dureeExtraitSec) =>
              setConfig((actuelle) => ({ ...actuelle, dureeExtraitSec }))
            }
          />
          <ChoixGroupe
            legende="Écoutes par extrait"
            valeurs={ECOUTES_MAX}
            valeur={config.ecoutesMax}
            formater={(valeur) => `${valeur} écoute${valeur === 1 ? '' : 's'}`}
            onChange={(ecoutesMax) => setConfig((actuelle) => ({ ...actuelle, ecoutesMax }))}
          />
          <ChoixGroupe
            legende="Chrono indicatif par extrait"
            valeurs={CHRONOS}
            valeur={config.chronoReponseSec}
            formater={(valeur) => (valeur === null ? 'Aucun' : `${valeur} s`)}
            onChange={(chronoReponseSec) =>
              setConfig((actuelle) => ({ ...actuelle, chronoReponseSec }))
            }
          />

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-4">
            <p className="text-xs text-ink-soft">
              {config.nombreExtraits} extraits · {config.dureeExtraitSec} s · notation 1 point
              par question
            </p>
            <button
              type="button"
              onClick={demarrer}
              className="inline-flex items-center gap-2 rounded-full bg-rose px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-rose/25 transition hover:bg-rose/90"
            >
              <Flag className="h-4 w-4" aria-hidden />
              Commencer la simulation
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (phase === 'bilan' && bilan) {
    return (
      <section aria-labelledby="titre-bilan" className="space-y-6">
        <div className="rounded-[2rem] border border-ink/10 bg-jaune-soft/80 p-6 sm:p-8">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-ink-soft">
            <Flag className="h-4 w-4" aria-hidden />
            Bilan de la simulation
          </p>
          <h2
            ref={bilanRef}
            id="titre-bilan"
            tabIndex={-1}
            className="mt-1 font-display text-5xl leading-none text-ink focus:outline-none"
          >
            {bilan.points} / {bilan.total}
          </h2>
          <p className="mt-1 text-lg font-bold text-ink">{bilan.pourcentage} %</p>
          <p className="mt-1 max-w-xl text-sm text-ink-soft">{mentionBilan(bilan.pourcentage)}</p>
          <button
            type="button"
            onClick={nouvelleSimulation}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-paper transition hover:bg-ink/90"
          >
            <RotateCcw className="h-4 w-4" aria-hidden />
            Nouvelle simulation
          </button>
        </div>

        <div className="space-y-3">
          {bilan.resultats.map((resultat, rang) => (
            <details
              key={`${resultat.extrait.oeuvre.id}-${rang}`}
              className="group rounded-3xl border border-ink/10 bg-card/80 p-4"
            >
              <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-3">
                <span className="flex min-w-0 items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-paper text-xs font-bold text-ink-soft">
                    {rang + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold text-ink">
                      {resultat.extrait.oeuvre.titre}
                    </span>
                    <span className="block text-xs text-ink-soft">
                      {resultat.extrait.oeuvre.compositeur}
                    </span>
                  </span>
                </span>
                <span className="flex items-center gap-2">
                  <Pastille ok={resultat.oeuvreExacte} label="Œuvre" />
                  <Pastille ok={resultat.epoqueExacte} label="Époque" />
                  <Pastille ok={resultat.categorieExacte} label="Catégorie" />
                  <span className="ml-1 text-sm font-bold text-ink">{resultat.points}/3</span>
                </span>
              </summary>
              <div className="mt-4">
                <MiniFiche oeuvre={resultat.extrait.oeuvre} />
              </div>
            </details>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="titre-epreuve" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-ink-soft">
            Simulation en cours
          </p>
          <h2 id="titre-epreuve" className="font-display text-4xl leading-none text-ink">
            Extrait {index + 1} / {extraits.length}
          </h2>
          <p className="sr-only" aria-live="polite">
            Extrait {index + 1} sur {extraits.length}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {tempsRestant !== null ? (
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${
                tempsRestant <= 10 ? 'bg-rose-soft text-ink' : 'bg-card/70 text-ink-soft'
              }`}
            >
              <Clock3 className="h-4 w-4" aria-hidden />
              {tempsRestant === 0 ? 'Temps écoulé' : formatTime(tempsRestant)}
            </span>
          ) : null}
          <span className="rounded-full border border-ink/10 bg-card/70 px-3 py-1.5 text-xs font-semibold text-ink-soft">
            {config.ecoutesMax} écoute{config.ecoutesMax === 1 ? '' : 's'} max
          </span>
        </div>
      </div>

      <div
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={extraits.length}
        aria-valuenow={index + 1}
        aria-label="Progression de la simulation"
        className="h-2 overflow-hidden rounded-full bg-card/70"
      >
        <div
          className="h-full rounded-full bg-violet transition-all"
          style={{ width: `${((index + 1) / extraits.length) * 100}%` }}
        />
      </div>

      {extrait ? (
        <>
          <BlindPlayer
            key={`${index}-${extrait.oeuvre.id}`}
            oeuvre={extrait.oeuvre}
            debutImposeSec={extrait.debutSec}
            dureeExtraitSec={extrait.dureeExtraitSec}
            maxEcoutes={config.ecoutesMax}
            consigne="Écoute l’extrait avec attention. Tu peux l’écouter dans la limite prévue, puis réponds aux trois questions."
          />

          <div className="space-y-3">
            <QuestionChoix
              numero={1}
              intitule="Quelle est cette œuvre ?"
              name={`simulation-oeuvre-${index}`}
              options={extrait.questionOeuvre.options}
              valeur={courante.oeuvreId ?? null}
              onChange={(id) => setCourante((actuelle) => ({ ...actuelle, oeuvreId: id }))}
            />
            <QuestionChoix
              numero={2}
              intitule="À quelle époque appartient-elle ?"
              name={`simulation-epoque-${index}`}
              options={extrait.questionEpoque.options}
              valeur={courante.epoqueId ?? null}
              onChange={(id) =>
                setCourante((actuelle) => ({ ...actuelle, epoqueId: id as EpoqueId }))
              }
            />
            <QuestionChoix
              numero={3}
              intitule="Quelle catégorie stylistique entends-tu ?"
              name={`simulation-categorie-${index}`}
              options={extrait.questionCategorie.options}
              valeur={courante.categorieId ?? null}
              onChange={(id) => setCourante((actuelle) => ({ ...actuelle, categorieId: id }))}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p id="simulation-indice" className="text-xs font-semibold text-ink-soft">
              {complet
                ? dernier
                  ? 'Prêt pour le bilan final.'
                  : 'Prêt pour l’extrait suivant.'
                : 'Réponds aux trois questions pour continuer.'}
            </p>
            <button
              type="button"
              onClick={valider}
              aria-disabled={!complet}
              aria-describedby="simulation-indice"
              className="inline-flex items-center gap-2 rounded-full bg-rose px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-rose/25 transition hover:bg-rose/90 aria-disabled:cursor-not-allowed aria-disabled:opacity-40"
            >
              {dernier ? 'Voir le bilan' : 'Valider et continuer'}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </>
      ) : null}
    </section>
  );
}

function Pastille({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${
        ok ? 'bg-teal-soft text-ink' : 'bg-rose-soft text-ink'
      }`}
    >
      {ok ? <Check className="h-3.5 w-3.5" aria-hidden /> : <X className="h-3.5 w-3.5" aria-hidden />}
      <span aria-hidden>{label}</span>
      <span className="sr-only">{ok ? `${label} : réussie` : `${label} : manquée`}</span>
    </span>
  );
}
