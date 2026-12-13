import { CategorieStylistique, EpoqueDefinition, Oeuvre } from '../types/domain';

export const EPOQUES: EpoqueDefinition[] = [
  { id: 'baroque', label: 'Baroque', periode: 'env. 1600 – 1750' },
  { id: 'classique', label: 'Classique', periode: 'env. 1750 – 1827' },
  { id: 'romantique', label: 'Romantique', periode: 'env. 1820 – 1900' },
  { id: 'moderne', label: 'Moderne', periode: 'env. 1890 – 1945' },
  { id: 'contemporain', label: 'Contemporain', periode: 'depuis 1945' },
];

export const CATEGORIES_STYLISTIQUES: CategorieStylistique[] = [
  { id: 'opera', label: 'Opéra', nature: 'vocale', epoquePrincipale: 'baroque' },
  {
    id: 'ouverture-opera',
    label: "Ouverture d'opéra (tragédie lyrique)",
    nature: 'instrumentale',
    epoquePrincipale: 'baroque',
  },
  { id: 'oratorio', label: 'Oratorio', nature: 'vocale', epoquePrincipale: 'baroque' },
  { id: 'fugue', label: 'Fugue', nature: 'instrumentale', epoquePrincipale: 'baroque' },
  { id: 'sonate', label: 'Sonate', nature: 'instrumentale', epoquePrincipale: 'classique' },
  {
    id: 'quatuor-cordes',
    label: 'Quatuor à cordes',
    nature: 'instrumentale',
    epoquePrincipale: 'classique',
  },
  { id: 'lied', label: 'Lied', nature: 'vocale', epoquePrincipale: 'romantique' },
  { id: 'nocturne', label: 'Nocturne', nature: 'instrumentale', epoquePrincipale: 'romantique' },
  {
    id: 'symphonie-programme',
    label: 'Symphonie à programme',
    nature: 'instrumentale',
    epoquePrincipale: 'romantique',
  },
  {
    id: 'impressionnisme',
    label: 'Impressionnisme',
    nature: 'instrumentale',
    epoquePrincipale: 'moderne',
  },
  {
    id: 'atonalite',
    label: 'Atonalité (expressionnisme / Sprechgesang)',
    nature: 'mixte',
    epoquePrincipale: 'moderne',
  },
  {
    id: 'neoclassicisme',
    label: 'Néoclassicisme',
    nature: 'instrumentale',
    epoquePrincipale: 'moderne',
  },
  {
    id: 'melodie',
    label: 'Mélodie française',
    nature: 'vocale',
    epoquePrincipale: 'moderne',
  },
  {
    id: 'musique-concrete',
    label: 'Musique concrète',
    nature: 'electroacoustique',
    epoquePrincipale: 'contemporain',
  },
  {
    id: 'serialisme-integral',
    label: 'Sérialisme intégral',
    nature: 'instrumentale',
    epoquePrincipale: 'contemporain',
  },
  {
    id: 'minimalisme',
    label: 'Musique minimaliste / répétitive',
    nature: 'instrumentale',
    epoquePrincipale: 'contemporain',
  },
  {
    id: 'electroacoustique',
    label: 'Musique électroacoustique (acousmatique)',
    nature: 'electroacoustique',
    epoquePrincipale: 'contemporain',
  },
];

export const REPERTOIRE: Oeuvre[] = [
  {
    id: 'monteverdi-orfeo',
    ordrePlaylist: 1,
    youtubeId: '-xQvuCZ7glE',
    titre: 'L’Orfeo — Acte III : « Possente spirto »',
    compositeur: 'Claudio Monteverdi',
    annee: '1607',
    epoque: 'baroque',
    categorieId: 'opera',
    dureeTotaleSec: 604,
    plageEcoute: { debutSec: 15, finSec: 575 },
    reperesEcoute: [
      'Monodie accompagnée : une seule ligne vocale ornée portée par la basse continue',
      'Ensemble baroque varié (clavecin, harpe, violes, cuivres)',
      'Virtuosité expressive au service du texte (seconda practica)',
    ],
    contexte:
      'Créé à Mantoue en 1607 pour l’Accademia degli Invaghiti, L’Orfeo est l’un des premiers grands opéras de l’histoire.',
    esthetique: [
      'Monodie accompagnée soutenue par la basse continue',
      'Ornementation vocale au service du texte (seconda practica)',
      'Alternance de récitatif, d’airs et de ritournelles instrumentales',
    ],
    comparaison: {
      avec: 'Oratorio',
      texte:
        'L’opéra est mis en scène ; l’oratorio se donne en concert, sans décor ni costumes.',
    },
    noteCours:
      'Créé en 1607 pour l’Accademia degli Invaghiti. Monteverdi fait le pont entre la Renaissance et le Baroque avec un ensemble instrumental imposant.',
  },
  {
    id: 'lully-atys',
    ordrePlaylist: 2,
    youtubeId: 'lLsFCIU5xw4',
    titre: 'Atys — Ouverture',
    compositeur: 'Jean-Baptiste Lully',
    annee: '1676',
    epoque: 'baroque',
    categorieId: 'ouverture-opera',
    dureeTotaleSec: 109,
    plageEcoute: { debutSec: 4, finSec: 102 },
    reperesEcoute: [
      'Rythmes pointés solennels à l’ouverture (style « ouverture à la française »)',
      'Section centrale plus vive et fuguée (imitations entre les cordes)',
      'Basse continue bien présente et timbres orchestraux baroques',
    ],
    contexte:
      'Tragédie en musique créée à la cour de Louis XIV en 1676, Atys illustre l’opéra français naissant.',
    esthetique: [
      'Ouverture à la française : section lente pointée puis fugato vif',
      'Récitatif français sur une déclamation mesurée',
      'Divertissements et chœurs intégrés au drame',
    ],
    comparaison: {
      avec: 'Opéra italien',
      texte:
        'Lully privilégie la langue française, la déclamation et la danse plutôt que la virtuosité italienne.',
    },
    noteCours:
      'Ouverture de la tragédie en musique Atys : caractère majestueux de la cour de Louis XIV suivi d’un fugato animé.',
  },
  {
    id: 'haendel-messiah',
    ordrePlaylist: 3,
    youtubeId: 'IUZEtVbJT5c',
    titre: 'Le Messie (Messiah) — « Hallelujah »',
    compositeur: 'Georg Friedrich Haendel',
    annee: '1741',
    epoque: 'baroque',
    categorieId: 'oratorio',
    dureeTotaleSec: 263,
    plageEcoute: { debutSec: 10, finSec: 248 },
    reperesEcoute: [
      'Grande participation du chœur alternant écriture homorythmique et entrées fuguées',
      'Accompagnement orchestral éclatant avec trompettes et timbales',
      'Texte sacré en anglais célébrant la résurrection (drame religieux non liturgique)',
    ],
    contexte:
      'Oratorio créé à Dublin en 1742, Le Messie est destiné à la salle de concert, non à la liturgie.',
    esthetique: [
      'Grand chœur alternant homorythmie et entrées fuguées',
      'Orchestre avec trompettes et timbales',
      'Texte biblique en anglais, sans mise en scène',
    ],
    comparaison: {
      avec: 'Opéra',
      texte:
        'Même ampleur dramatique, mais sans costumes, décor ni action scénique.',
    },
    noteCours:
      'Oratorio non liturgique (non intégré à une cérémonie religieuse) : grande sobriété scénique mais puissance chorale.',
  },
  {
    id: 'bach-bwv578',
    ordrePlaylist: 4,
    youtubeId: 'vITIeoxcfdM',
    titre: 'Petite fugue en sol mineur, BWV 578',
    compositeur: 'Jean-Sébastien Bach',
    annee: 'env. 1707',
    epoque: 'baroque',
    categorieId: 'fugue',
    dureeTotaleSec: 246,
    plageEcoute: { debutSec: 13, finSec: 240 },
    reperesEcoute: [
      'Orgue solo (clavier baroque et pédalier)',
      'Exposition progressive par imitation : une voix énonce le sujet, puis les autres le reprennent tour à tour',
      'Contrepoint continu à 4 voix sans interruption jusqu’à la cadence finale',
    ],
    contexte:
      'Fugue pour orgue composée vers 1707, représentative du contrepoint baroque allemand.',
    esthetique: [
      'Sujet bref énoncé seul puis imité à quatre voix',
      'Contrepoint continu sur pédalier et claviers',
      'Écriture savante sans texte, purement instrumentale',
    ],
    comparaison: {
      avec: 'Forme sonate',
      texte:
        'La fugue repose sur l’imitation d’un sujet ; la forme sonate sur l’exposition et le développement de thèmes.',
    },
    noteCours:
      'Modèle de la fugue baroque pour clavier : genre musical fondé sur l’imitation d’un sujet principal.',
  },
  {
    id: 'haydn-sonate-hob-xvi-16',
    ordrePlaylist: 5,
    youtubeId: 'ity8S2Voq0Y',
    titre: 'Sonate pour piano en mi bémol majeur, Hob. XVI:16',
    compositeur: 'Joseph Haydn',
    annee: 'env. 1766',
    epoque: 'classique',
    categorieId: 'sonate',
    dureeTotaleSec: 646,
    plageEcoute: { debutSec: 6, finSec: 635 },
    reperesEcoute: [
      'Clavier solo clair, phrases équilibrées et symétriques (périodicité)',
      'Mélodie chantante soutenue par un accompagnement léger et transparent',
      'Cadences nettes ponctuant le discours musical (en 3 mouvements)',
    ],
    contexte:
      'Sonate pour clavier composée vers 1766, au cœur de la période classique viennoise.',
    esthetique: [
      'Phrases symétriques et périodiques',
      'Mélodie chantante sur accompagnement léger',
      'Trois mouvements aux caractères contrastés',
    ],
    comparaison: {
      avec: 'Sonate baroque',
      texte:
        'La sonate classique s’organise autour de la forme sonate et d’un équilibre clair entre les mouvements.',
    },
    noteCours:
      'Clarté de la forme classique inspirée des Lumières : simplicité mélodique, symétrie et fonction harmonique lisible.',
  },
  {
    id: 'mozart-reine-nuit',
    ordrePlaylist: 6,
    youtubeId: 'CodvdRTX8zo',
    titre: 'La Flûte enchantée — « Der Hölle Rache kocht in meinem Herzen »',
    compositeur: 'Wolfgang Amadeus Mozart',
    annee: '1791',
    epoque: 'classique',
    categorieId: 'opera',
    dureeTotaleSec: 187,
    plageEcoute: { debutSec: 8, finSec: 178 },
    reperesEcoute: [
      'Air d’opéra (Singspiel) en allemand pour soprano colorature très aiguë',
      'Vocalises staccato spectaculaires exprimant la colère',
      'Orchestre classique dynamique sans basse continue',
    ],
    contexte:
      'Air de La Flûte enchantée, Singspiel créé à Vienne en 1791, quelques semaines avant la mort de Mozart.',
    esthetique: [
      'Colorature virtuose et suraiguë',
      'Singspiel : numéros chantés et dialogues parlés en allemand',
      'Orchestre classique sans basse continue',
    ],
    comparaison: {
      avec: 'Opera seria',
      texte:
        'Le Singspiel mêle chant et parlé en allemand ; l’opera seria est entièrement chanté, souvent en italien.',
    },
    noteCours:
      'Air célèbre de la Reine de la Nuit : contraste dramatique classique porté par la virtuosité vocale.',
  },
  {
    id: 'lombardini-sirmen-quatuor',
    ordrePlaylist: 7,
    youtubeId: 'JYRwUygznuk',
    titre: 'Quatuor à cordes op. 3 n° 2 en si bémol majeur',
    compositeur: 'Maddalena Laura Lombardini Sirmen',
    annee: '1769',
    epoque: 'classique',
    categorieId: 'quatuor-cordes',
    dureeTotaleSec: 218,
    plageEcoute: { debutSec: 8, finSec: 208 },
    reperesEcoute: [
      'Quatuor à cordes (2 violons, alto, violoncelle)',
      'Dialogue élégant dominé par le premier violon avec phrases régulières',
      'Écriture galante et classique très claire',
    ],
    contexte:
      'Quatuor de Maddalena Laura Lombardini Sirmen, compositrice et violoniste italienne du XVIIIe siècle.',
    esthetique: [
      'Écriture galante claire et équilibrée',
      'Premier violon mélodique, dialogue entre les quatre cordes',
      'Phrases régulières typiques du style classique',
    ],
    comparaison: {
      avec: 'Trio sonate',
      texte:
        'Le quatuor à cordes confie une partie indépendante à chaque instrument, sans basse continue.',
    },
    noteCours:
      'Musique de chambre classique mettant en valeur la clarté formelle et l’équilibre des quatre cordes.',
  },
  {
    id: 'beethoven-op131',
    ordrePlaylist: 8,
    youtubeId: 'zApj5uJvLZQ',
    titre: 'Quatuor à cordes n° 14 en do dièse mineur, op. 131 (1er mvt)',
    compositeur: 'Ludwig van Beethoven',
    annee: '1826',
    epoque: 'classique',
    categorieId: 'quatuor-cordes',
    dureeTotaleSec: 426,
    plageEcoute: { debutSec: 8, finSec: 415 },
    reperesEcoute: [
      'Quatuor à cordes dans un climat grave, lent et introspectif (Adagio ma non troppo)',
      'Ouverture fuguée très expressive où chaque instrument entre en imitation',
      'Dernier style de Beethoven : tension harmonique annonçant le romantisme',
    ],
    contexte:
      'Quatuor n° 14 composé en 1826, au terme de la vie de Beethoven, dans un style déjà tourné vers le romantisme.',
    esthetique: [
      'Sept mouvements enchaînés sans interruption',
      'Ouverture fuguée et contrepoint dense',
      'Tension harmonique et expression introspective',
    ],
    comparaison: {
      avec: 'Quatuor classique',
      texte:
        'Beethoven élargit la forme et l’expression tout en restant rattaché à l’époque classique par le cours.',
    },
    noteCours:
      'Œuvre tardive de la fin de l’époque classique (1826) : densité contrapuntique et profondeur expressive hors normes.',
  },
  {
    id: 'schubert-gretchen',
    ordrePlaylist: 9,
    youtubeId: '9OhfDmWgEJI',
    titre: 'Gretchen am Spinnrade (Marguerite au rouet), D. 118',
    compositeur: 'Franz Schubert',
    annee: '1814',
    epoque: 'romantique',
    categorieId: 'lied',
    dureeTotaleSec: 224,
    plageEcoute: { debutSec: 5, finSec: 218 },
    reperesEcoute: [
      'Voix solo (soprano) et piano sur un texte allemand de Goethe',
      'Motif continu et tournoyant au piano évoquant le mouvement du rouet',
      'Montée dramatique culminant sur un arrêt soudain du piano avant la reprise',
    ],
    contexte:
      'Lied composé en 1814 sur un poème de Goethe, à l’âge de dix-sept ans.',
    esthetique: [
      'Voix et piano traités à égalité',
      'Motif de piano continu évoquant le rouet',
      'Montée dramatique puis silence expressif',
    ],
    comparaison: {
      avec: 'Mélodie française',
      texte:
        'Le Lied est allemand et intimiste ; la mélodie française privilégie la déclamation et la couleur harmonique.',
    },
    noteCours:
      'Lied romantique emblématique : le piano devient partenaire narratif et psychologique de la voix.',
  },
  {
    id: 'chopin-nocturne-op9-2',
    ordrePlaylist: 10,
    youtubeId: 'QR10Od1cLaM',
    titre: 'Nocturne en mi bémol majeur, op. 9 n° 2',
    compositeur: 'Frédéric Chopin',
    annee: '1832',
    epoque: 'romantique',
    categorieId: 'nocturne',
    dureeTotaleSec: 264,
    plageEcoute: { debutSec: 6, finSec: 255 },
    reperesEcoute: [
      'Piano solo avec main droite très chantante et ornée (bel canto pianistique)',
      'Accompagnement régulier en valse lente / arpèges à la main gauche',
      'Usage expressif du rubato et climat rêveur, intime',
    ],
    contexte:
      'Nocturne composé en 1832, alors que Chopin s’installe à Paris et développe un piano de salon virtuose.',
    esthetique: [
      'Mélodie ornée et chantante (bel canto)',
      'Accompagnement en arpèges, rubato expressif',
      'Climat intime et rêveur',
    ],
    comparaison: {
      avec: 'Lied',
      texte:
        'Le nocturne est purement pianistique ; le Lied associe une voix à un poème.',
    },
    noteCours:
      'Pièce de caractère romantique pour piano : lyrisme personnel, sensibilité et ornementation souple.',
  },
  {
    id: 'berlioz-symphonie-fantastique',
    ordrePlaylist: 11,
    youtubeId: 'kYQHTTL-Gqw',
    titre: 'Symphonie fantastique, op. 14 — V. « Songe d’une nuit du Sabbat »',
    compositeur: 'Hector Berlioz',
    annee: '1830',
    epoque: 'romantique',
    categorieId: 'symphonie-programme',
    dureeTotaleSec: 662,
    plageEcoute: { debutSec: 8, finSec: 650 },
    reperesEcoute: [
      'Grand orchestre romantique avec effets spectaculaires (cloches graves, cuivres, bois grinçants)',
      'Transformation grotesque de l’« idée fixe » (petite clarinette) et citation du Dies Irae',
      'Ronde du sabbat fuguée menant à un finale orchestral déchaîné',
    ],
    contexte:
      'Cinquième mouvement de la Symphonie fantastique créée en 1830, manifeste du romantisme orchestral français.',
    esthetique: [
      'Idée fixe transformée et déformée',
      'Orchestration spectaculaire : cloches, cuivres, bois grinçants',
      'Symphonie à programme racontant une histoire',
    ],
    comparaison: {
      avec: 'Symphonie absolue',
      texte:
        'La symphonie à programme s’appuie sur un récit ; la symphonie absolue se veut purement musicale.',
    },
    noteCours:
      'Symphonie à programme (1830) : développement de l’orchestration et récurrence de l’idée fixe représentant l’être aimé.',
  },
  {
    id: 'maier-sonate-violon',
    ordrePlaylist: 12,
    youtubeId: 'GF5JhYOOX5s',
    titre: 'Sonate pour violon et piano en si mineur',
    compositeur: 'Amanda Maier',
    annee: '1878',
    epoque: 'romantique',
    categorieId: 'sonate',
    dureeTotaleSec: 1194,
    plageEcoute: { debutSec: 6, finSec: 1180 },
    reperesEcoute: [
      'Duo romantique violon et piano à écriture dense et passionnée',
      'Dialogues fougueux et longues phrases lyriques typiques de la fin du XIXe siècle',
      'Contraste entre mouvements rapides véhéments et passage central chantant',
    ],
    contexte:
      'Sonate de la compositrice et violoniste suédoise Amanda Maier, formée à Leipzig et active dans les salons européens.',
    esthetique: [
      'Dialogue dense entre violon et piano',
      'Lyrisme et fougue de la fin du XIXe siècle',
      'Contraste entre mouvements véhéments et passage chantant',
    ],
    comparaison: {
      avec: 'Sonate classique',
      texte:
        'La sonate romantique élargit les proportions et l’expression tout en gardant le cadre en mouvements.',
    },
    noteCours:
      'Musique de chambre romantique (1878) : équilibre dramatique entre le violon et un piano orchestral.',
  },
  {
    id: 'debussy-pagodes',
    ordrePlaylist: 13,
    youtubeId: 'lswHSnJ0Rlw',
    titre: 'Estampes — 1. « Pagodes »',
    compositeur: 'Claude Debussy',
    annee: '1903',
    epoque: 'moderne',
    categorieId: 'impressionnisme',
    dureeTotaleSec: 305,
    plageEcoute: { debutSec: 6, finSec: 296 },
    reperesEcoute: [
      'Piano solo aux harmonies très riches et flottantes, avec peu de tension cadentielle',
      'Gammes pentatoniques et résonances évoquant le gamelan javanais',
      'Superposition de timbres et pédale créant un halo sonore',
    ],
    contexte:
      'Première pièce des Estampes (1903), inspirée par les musiques entendues à l’Exposition universelle de 1889.',
    esthetique: [
      'Gammes pentatoniques et résonances de gamelan',
      'Harmonies flottantes, peu de tension cadentielle',
      'Timbre et pédale créant un halo sonore',
    ],
    comparaison: {
      avec: 'Romantisme',
      texte:
        'L’impressionnisme privilégie la couleur et l’atmosphère plutôt que la confidence lyrique.',
    },
    noteCours:
      'Réaction impressionniste au romantisme : harmonies riches, peu de tension directionnelle et inspiration orientale (gamelan).',
  },
  {
    id: 'schoenberg-pierrot-lunaire',
    ordrePlaylist: 14,
    youtubeId: 'SQHetkChKl8',
    titre: 'Pierrot lunaire, op. 21 — 5. « Valse de Chopin »',
    compositeur: 'Arnold Schönberg',
    annee: '1912',
    epoque: 'moderne',
    categorieId: 'atonalite',
    dureeTotaleSec: 78,
    plageEcoute: { debutSec: 4, finSec: 73 },
    reperesEcoute: [
      'Voix en Sprechgesang (mi-parlé, mi-chanté) sur un texte expressionniste',
      'Langage atonal sans centre tonal ni résolution traditionnelle',
      'Petit ensemble de chambre coloré (flûte, clarinette, piano)',
    ],
    contexte:
      'Cinquième numéro de Pierrot lunaire (1912), mélodrame expressionniste sur des poèmes d’Albert Giraud.',
    esthetique: [
      'Sprechgesang : voix mi-parlée, mi-chantée',
      'Atonalité sans centre ni résolution tonale',
      'Ensemble de chambre aux timbres acides',
    ],
    comparaison: {
      avec: 'Musique tonale',
      texte:
        'L’atonalité abandonne la hiérarchie autour d’une tonique et la résolution attendue des dissonances.',
    },
    noteCours:
      'Réaction atonale au romantisme : abandon de la tonalité et écriture vocale expressionniste.',
  },
  {
    id: 'stravinsky-pulcinella',
    ordrePlaylist: 15,
    youtubeId: '0VwKEFofhzg',
    titre: 'Pulcinella — Ouverture',
    compositeur: 'Igor Stravinsky',
    annee: '1920',
    epoque: 'moderne',
    categorieId: 'neoclassicisme',
    dureeTotaleSec: 118,
    plageEcoute: { debutSec: 5, finSec: 112 },
    reperesEcoute: [
      'Orchestre de chambre réduit au lieu du grand orchestre romantique',
      'Reprise de formes et gestes baroques/classiques avec rythmes nets et harmonies piquantes',
      'Structures transparentes, sens de la clarté et détachement expressif',
    ],
    contexte:
      'Ouverture de Pulcinella (1920), ballet commandé par Diaghilev et fondé sur des musiques de Pergolèse.',
    esthetique: [
      'Emprunts au répertoire baroque',
      'Orchestre de chambre et textures transparentes',
      'Rythmes nets, harmonies piquantes, détachement expressif',
    ],
    comparaison: {
      avec: 'Néoromantisme',
      texte:
        'Le néoclassicisme revient aux formes anciennes et à la clarté ; le néoromantisme prolonge l’effusion expressive.',
    },
    noteCours:
      'Néoclassicisme : retour aux formes du Baroque et du Classique, structures transparentes et musique « en soi ».',
  },
  {
    id: 'boulanger-reflets',
    ordrePlaylist: 16,
    youtubeId: 'IhPuF-X_sII',
    titre: 'Reflets',
    compositeur: 'Lili Boulanger',
    annee: '1911',
    epoque: 'moderne',
    categorieId: 'melodie',
    dureeTotaleSec: 152,
    plageEcoute: { debutSec: 5, finSec: 146 },
    reperesEcoute: [
      'Mélodie française pour voix et piano sur un poème de Maurice Maeterlinck',
      'Harmonies raffinées, chatoyantes et intimistes au piano',
      'Déclamation vocale fluide, proche de l’esthétique symboliste',
    ],
    contexte:
      'Mélodie composée en 1911 sur un poème symboliste de Maurice Maeterlinck.',
    esthetique: [
      'Voix et piano dans une déclamation fluide',
      'Harmonies raffinées et chatoyantes',
      'Esthétique symboliste, proche de l’intime',
    ],
    comparaison: {
      avec: 'Lied',
      texte:
        'La mélodie française est en français et cultive la déclamation ; le Lied est allemand et souvent narratif.',
    },
    noteCours:
      'Lili Boulanger (1893–1918), 1re femme Prix de Rome (1913) : écriture sensible pour voix et piano dans la tradition de la mélodie.',
  },
  {
    id: 'schaeffer-chemins-de-fer',
    ordrePlaylist: 17,
    youtubeId: 'N9pOq8u6-bA',
    titre: 'Cinq études de bruits — Étude aux chemins de fer',
    compositeur: 'Pierre Schaeffer',
    annee: '1948',
    epoque: 'contemporain',
    categorieId: 'musique-concrete',
    dureeTotaleSec: 174,
    plageEcoute: { debutSec: 4, finSec: 168 },
    reperesEcoute: [
      'Sons réels enregistrés de locomotives, sifflets et roues sur les rails',
      'Montage rythmique, boucles et traitement sur support analogique (sans instruments)',
      'Première œuvre fondatrice de la musique concrète (1948)',
    ],
    contexte:
      'Étude composée en 1948 au Studio d’essai de la RTF, fondatrice de la musique concrète.',
    esthetique: [
      'Sons réels enregistrés : locomotives, sifflets, roues',
      'Montage, boucles et transformations sur bande',
      'Absence d’instruments et d’interprètes au sens traditionnel',
    ],
    comparaison: {
      avec: 'Musique électronique',
      texte:
        'La musique concrète part de sons enregistrés ; la musique électronique les synthétise.',
    },
    noteCours:
      'Technologie sonore après 1945 : Pierre Schaeffer explore la conception et le montage du son enregistré.',
  },
  {
    id: 'messiaen-mode-valeurs',
    ordrePlaylist: 18,
    youtubeId: 'tippo8S5YlI',
    titre: 'Quatre Études de rythme — Mode de valeurs et d’intensités',
    compositeur: 'Olivier Messiaen',
    annee: '1949',
    epoque: 'contemporain',
    categorieId: 'serialisme-integral',
    dureeTotaleSec: 276,
    plageEcoute: { debutSec: 6, finSec: 268 },
    reperesEcoute: [
      'Piano solo extrêmement fragmenté, pointilliste, sans mélodie ni pulsation régulière',
      'Chaque hauteur est liée à une durée, une intensité et un mode d’attaque fixes',
      'Écriture abstraite évitant l’expression romantique des émotions',
    ],
    contexte:
      'Étude de 1949 annonçant le sérialisme intégral, écrite pour piano seul.',
    esthetique: [
      'Chaque hauteur liée à une durée, une intensité et une attaque',
      'Écriture pointilliste, sans mélodie ni pulsation régulière',
      'Organisation abstraite des paramètres',
    ],
    comparaison: {
      avec: 'Dodécaphonisme',
      texte:
        'Le sérialisme intégral étend la série aux durées, intensités et attaques, pas seulement aux hauteurs.',
    },
    noteCours:
      'Sérialisme intégral : organisation systématique de tous les paramètres (hauteurs, durées, intensités, attaques).',
  },
  {
    id: 'reich-music-18-musicians',
    ordrePlaylist: 19,
    youtubeId: 'Bub8ZBPsK-8',
    titre: 'Music for 18 Musicians — Section IV',
    compositeur: 'Steve Reich',
    annee: '1976',
    epoque: 'contemporain',
    categorieId: 'minimalisme',
    dureeTotaleSec: 400,
    plageEcoute: { debutSec: 6, finSec: 390 },
    reperesEcoute: [
      'Répétition continue de motifs courts à pulsation rapide et régulière',
      'Ensemble de percussions (marimbas, xylophones), pianos, voix et vents',
      'Transformations très graduelles sur un matériau harmonique minimal',
    ],
    contexte:
      'Section IV de Music for 18 Musicians (1976), somme du minimalisme américain.',
    esthetique: [
      'Répétition de motifs courts sur une pulsation régulière',
      'Ensemble de percussions, pianos, voix et vents',
      'Transformations graduelles d’un matériau minimal',
    ],
    comparaison: {
      avec: 'Sérialisme',
      texte:
        'Le minimalisme repose sur la répétition et l’écoute du processus ; le sérialisme sur l’organisation systématique.',
    },
    noteCours:
      'Musique minimaliste / répétitive (États-Unis, années 1960–70) : répétition de motifs courts et ressources limitées.',
  },
  {
    id: 'barrett-opening',
    ordrePlaylist: 20,
    youtubeId: 'FCvToP2DaJQ',
    titre: 'Opening',
    compositeur: 'Natasha Barrett',
    annee: '2003',
    epoque: 'contemporain',
    categorieId: 'electroacoustique',
    dureeTotaleSec: 184,
    plageEcoute: { debutSec: 6, finSec: 176 },
    reperesEcoute: [
      'Œuvre électroacoustique sur support (acousmatique) sans interprète sur scène',
      'Matières sonores spatialisées : résonances métalliques, craquements, nappes immersives',
      'Exploration contemporaine des timbres et de l’espace sonore',
    ],
    contexte:
      'Œuvre acousmatique de 2003, diffusée sur plusieurs haut-parleurs sans interprète sur scène.',
    esthetique: [
      'Matières sonores spatialisées',
      'Résonances métalliques, craquements, nappes immersives',
      'Composition directe sur support',
    ],
    comparaison: {
      avec: 'Musique mixte',
      texte:
        'L’acousmatique se diffuse seule sur support ; la musique mixte associe support et instrument vivant.',
    },
    noteCours:
      'Création électroacoustique contemporaine prolongeant les recherches sur la conception et la diffusion du son.',
  },
];

export const EPOQUE_BY_ID = Object.fromEntries(
  EPOQUES.map((e) => [e.id, e]),
) as Record<EpoqueDefinition['id'], EpoqueDefinition>;

export const CATEGORIE_BY_ID = Object.fromEntries(
  CATEGORIES_STYLISTIQUES.map((c) => [c.id, c]),
) as Record<string, CategorieStylistique>;

export const OEUVRE_BY_ID = Object.fromEntries(
  REPERTOIRE.map((o) => [o.id, o]),
) as Record<string, Oeuvre>;
