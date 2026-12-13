export type EpoqueId =
  | 'baroque'
  | 'classique'
  | 'romantique'
  | 'moderne'
  | 'contemporain';

export interface EpoqueDefinition {
  id: EpoqueId;
  label: string;
  periode: string;
}

export type NatureFormation = 'vocale' | 'instrumentale' | 'mixte' | 'electroacoustique';

export interface CategorieStylistique {
  id: string;
  label: string;
  nature: NatureFormation;
  epoquePrincipale?: EpoqueId;
}

export interface PlageEcoute {
  debutSec: number;
  finSec: number;
}

export interface Oeuvre {
  id: string;
  ordrePlaylist: number;
  youtubeId: string;
  titre: string;
  compositeur: string;
  annee: string;
  epoque: EpoqueId;
  categorieId: string;
  dureeTotaleSec: number;
  plageEcoute: PlageEcoute;
  reperesEcoute: string[];
  noteCours: string;
  contexte: string;
  esthetique: string[];
  comparaison: Comparaison;
}

export interface Comparaison {
  avec: string;
  texte: string;
}

export interface ComparaisonTheorie {
  titre: string;
  texte: string;
}

export type ThemeTheorie = EpoqueId | 'mixte';

export type TypeFiche = 'epoque' | 'courant' | 'notion';

export interface FicheTheorie {
  id: string;
  titre: string;
  type: TypeFiche;
  epoque: EpoqueId;
  parentId?: string;
  contexte: string;
  esthetique: string[];
  autresArts: string;
  comparaisons: ComparaisonTheorie[];
  exemples: string[];
}

export interface QuestionTheorie {
  id: string;
  theme: EpoqueId;
  ficheId: string;
  intitule: string;
  options: { id: string; label: string }[];
  bonneReponseId: string;
  explication: string;
}

export interface QuestionChoix<T extends string = string> {
  options: { id: T; label: string; sousTitre?: string }[];
  bonneReponseId: T;
}

export interface ExtraitQuiz {
  oeuvre: Oeuvre;
  debutSec: number;
  dureeExtraitSec: number;
  questionOeuvre: QuestionChoix<string>;
  questionEpoque: QuestionChoix<EpoqueId>;
  questionCategorie: QuestionChoix<string>;
}

export interface ReponseExtrait {
  oeuvreId?: string;
  epoqueId?: EpoqueId;
  categorieId?: string;
}

export interface ResultatExtrait {
  extrait: ExtraitQuiz;
  reponse: ReponseExtrait;
  oeuvreExacte: boolean;
  epoqueExacte: boolean;
  categorieExacte: boolean;
  points: number;
}

export interface ConfigSimulation {
  nombreExtraits: 5 | 10 | 15 | 20;
  dureeExtraitSec: 30 | 45 | 60;
  ecoutesMax: 1 | 2;
  chronoReponseSec: number | null;
}
