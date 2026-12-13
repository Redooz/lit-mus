import {
  CATEGORIES_STYLISTIQUES,
  CATEGORIE_BY_ID,
  EPOQUES,
  REPERTOIRE,
} from '../data/repertoire';
import {
  CategorieStylistique,
  ConfigSimulation,
  EpoqueId,
  ExtraitQuiz,
  Oeuvre,
  QuestionChoix,
  ReponseExtrait,
  ResultatExtrait,
} from '../types/domain';

export type Rng = () => number;

const TAILLE_POOL_DISTRACTEURS = 8;

export function shuffleWithRng<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const copie = [...items];
  for (let i = copie.length - 1; i > 0; i -= 1) {
    const j = Math.min(i, Math.floor(rng() * (i + 1)));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

/** Durée réellement jouable : un extrait ne peut pas déborder de la Plage d'écoute. */
export function dureeExtraitEffective(oeuvre: Oeuvre, dureeExtraitSec: number): number {
  const disponible = oeuvre.plageEcoute.finSec - oeuvre.plageEcoute.debutSec;
  return Math.min(Math.max(0, dureeExtraitSec), disponible);
}

export function pickRandomStart(
  oeuvre: Oeuvre,
  dureeExtraitSec: number,
  rng: Rng = Math.random,
): number {
  const { debutSec, finSec } = oeuvre.plageEcoute;
  const dernierDepart = finSec - dureeExtraitEffective(oeuvre, dureeExtraitSec);
  const amplitude = dernierDepart - debutSec;
  return debutSec + Math.min(amplitude, Math.floor(rng() * (amplitude + 1)));
}

/** Pertinence d'une œuvre comme distracteur : même époque, même genre, même formation. */
function sontEpoquesVoisines(a: Oeuvre['epoque'], b: Oeuvre['epoque']): boolean {
  const indexA = EPOQUES.findIndex((epoque) => epoque.id === a);
  const indexB = EPOQUES.findIndex((epoque) => epoque.id === b);
  return Math.abs(indexA - indexB) === 1;
}

export function scoreOeuvreDistracteur(cible: Oeuvre, candidat: Oeuvre): number {
  let score = 0;
  if (candidat.epoque === cible.epoque) {
    score += 3;
  } else if (sontEpoquesVoisines(cible.epoque, candidat.epoque)) {
    score += 1;
  }
  if (candidat.categorieId === cible.categorieId) score += 2;
  if (CATEGORIE_BY_ID[candidat.categorieId].nature === CATEGORIE_BY_ID[cible.categorieId].nature) {
    score += 2;
  }
  return score;
}

/** Pertinence d'une catégorie comme distracteur : même formation vocale/instrumentale, même période. */
export function scoreCategorieDistracteur(
  cible: CategorieStylistique,
  candidat: CategorieStylistique,
  epoque: EpoqueId,
): number {
  let score = 0;
  if (candidat.nature === cible.nature) score += 3;
  if (candidat.epoquePrincipale === epoque) score += 2;
  return score;
}

/**
 * Classe les candidats par pertinence, puis tire `nombre` distracteurs dans le haut du classement.
 * Le tirage dans un pool restreint garde des propositions crédibles sans rendre la question triviale.
 */
export function choisirDistracteurs<T>(
  candidats: readonly T[],
  score: (candidat: T) => number,
  nombre: number,
  rng: Rng,
): T[] {
  const classement = candidats
    .map((candidat) => ({ candidat, score: score(candidat), departage: rng() }))
    .sort((a, b) => b.score - a.score || a.departage - b.departage)
    .map((entree) => entree.candidat);

  const pool = classement.slice(0, TAILLE_POOL_DISTRACTEURS);
  return shuffleWithRng(pool, rng).slice(0, nombre);
}

function buildOeuvreQuestion(cible: Oeuvre, rng: Rng): QuestionChoix<string> {
  const distracteurs = choisirDistracteurs(
    REPERTOIRE.filter((candidat) => candidat.id !== cible.id),
    (candidat) => scoreOeuvreDistracteur(cible, candidat),
    3,
    rng,
  );

  const options = shuffleWithRng([cible, ...distracteurs], rng).map((oeuvre) => ({
    id: oeuvre.id,
    label: oeuvre.titre,
    sousTitre: oeuvre.compositeur,
  }));

  return { options, bonneReponseId: cible.id };
}

function buildEpoqueQuestion(cible: Oeuvre): QuestionChoix<EpoqueId> {
  return {
    options: EPOQUES.map((epoque) => ({
      id: epoque.id,
      label: epoque.label,
      sousTitre: epoque.periode,
    })),
    bonneReponseId: cible.epoque,
  };
}

function buildCategorieQuestion(cible: Oeuvre, rng: Rng): QuestionChoix<string> {
  const categorieCible = CATEGORIE_BY_ID[cible.categorieId];

  const distracteurs = choisirDistracteurs(
    CATEGORIES_STYLISTIQUES.filter((candidat) => candidat.id !== categorieCible.id),
    (candidat) => scoreCategorieDistracteur(categorieCible, candidat, cible.epoque),
    3,
    rng,
  );

  const options = shuffleWithRng([categorieCible, ...distracteurs], rng).map((categorie) => ({
    id: categorie.id,
    label: categorie.label,
  }));

  return { options, bonneReponseId: categorieCible.id };
}

export function buildExtraitQuiz(
  oeuvre: Oeuvre,
  dureeExtraitSec: number,
  rng: Rng = Math.random,
): ExtraitQuiz {
  const duree = dureeExtraitEffective(oeuvre, dureeExtraitSec);
  return {
    oeuvre,
    debutSec: pickRandomStart(oeuvre, duree, rng),
    dureeExtraitSec: duree,
    questionOeuvre: buildOeuvreQuestion(oeuvre, rng),
    questionEpoque: buildEpoqueQuestion(oeuvre),
    questionCategorie: buildCategorieQuestion(oeuvre, rng),
  };
}

export function buildSimulationSession(
  config: ConfigSimulation,
  rng: Rng = Math.random,
): ExtraitQuiz[] {
  const selection = shuffleWithRng(REPERTOIRE, rng).slice(0, config.nombreExtraits);
  return selection.map((oeuvre) => buildExtraitQuiz(oeuvre, config.dureeExtraitSec, rng));
}

export function pickNextPracticeOeuvre(
  currentId: string | null,
  rng: Rng = Math.random,
): Oeuvre {
  const candidats = currentId
    ? REPERTOIRE.filter((oeuvre) => oeuvre.id !== currentId)
    : REPERTOIRE;
  return candidats[Math.min(candidats.length - 1, Math.floor(rng() * candidats.length))];
}

export function evaluateReponse(
  extrait: ExtraitQuiz,
  reponse: ReponseExtrait,
): ResultatExtrait {
  const oeuvreExacte = reponse.oeuvreId === extrait.questionOeuvre.bonneReponseId;
  const epoqueExacte = reponse.epoqueId === extrait.questionEpoque.bonneReponseId;
  const categorieExacte = reponse.categorieId === extrait.questionCategorie.bonneReponseId;
  const points =
    (oeuvreExacte ? 1 : 0) + (epoqueExacte ? 1 : 0) + (categorieExacte ? 1 : 0);

  return {
    extrait,
    reponse,
    oeuvreExacte,
    epoqueExacte,
    categorieExacte,
    points,
  };
}

export function formatTime(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
