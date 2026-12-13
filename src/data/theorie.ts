import { FicheTheorie } from '../types/domain';

export const FICHES_EPOQUES: FicheTheorie[] = [
  {
    id: 'baroque',
    titre: 'Baroque',
    type: 'epoque',
    epoque: 'baroque',
    contexte:
      'Vers 1600, à Florence, la Camerata et les académies inventent l’opéra et la monodie accompagnée. Les monarchies absolues et les Églises catholique et protestante commandent des œuvres monumentales.',
    esthetique: [
      'Basse continue et monodie accompagnée',
      'Goût de l’ornement, du contraste et du mouvement',
      'Théâtre des affects : émouvoir par le texte et la musique',
      'Contrepoint savant (fugue) et formes instrumentales naissantes',
      'Clavier : clavecin, clavicorde et orgue',
      'Styles de clavier : Frescobaldi et Couperin (ornement), Bach (contrepoint), Scarlatti (sonate)',
    ],
    autresArts:
      'Peinture au clair-obscur et en mouvement (Le Caravage), sculpture théâtrale (Le Bernin), architecture des palais et des églises.',
    comparaisons: [
      {
        titre: 'Opéra et oratorio',
        texte: 'L’opéra est mis en scène ; l’oratorio est un drame sacré donné en concert.',
      },
      {
        titre: 'Concerto grosso et concerto de soliste',
        texte:
          'Le concerto grosso oppose un groupe de solistes à l’orchestre ; le concerto de soliste met un instrument seul en avant.',
      },
      {
        titre: 'Opéra italien, français et anglais',
        texte:
          'L’Italie invente l’opéra ; la France y résiste avant de créer la tragédie lyrique de Lully ; l’Angleterre mêle Purcell, ballad opera et oratorio anglais de Haendel.',
      },
    ],
    exemples: ['Monteverdi, L’Orfeo', 'Lully, Atys', 'Haendel, Le Messie', 'Bach, Petite fugue en sol mineur'],
  },
  {
    id: 'classique',
    titre: 'Classique',
    type: 'epoque',
    epoque: 'classique',
    contexte:
      'Le Siècle des Lumières valorise la raison, la nature et le progrès. La musique instrumentale se développe dans les salons, les concerts publics et les cours éclairées. À la fin de la période, Gluck réforme l’opéra à Vienne (1762) puis à Paris (1774).',
    esthetique: [
      'Clarté, équilibre et symétrie des phrases',
      'Formes fixes : sonate, symphonie, quatuor',
      'Mélodie chantante soutenue par une harmonie lisible',
      'Disparition progressive de la basse continue',
      'Symphonie en quatre mouvements et quatuor à parties indépendantes',
    ],
    autresArts:
      'Néoclassicisme en peinture et en architecture (retour à l’Antiquité), littérature des Lumières et théâtre de la raison.',
    comparaisons: [
      {
        titre: 'Opéra seria et opéra réformé',
        texte:
          'L’opera seria privilégie la virtuosité ; Gluck, à Vienne puis à Paris, veut un drame simple et vrai, avec chœurs, récitatif accompagné et orchestre au service de l’action.',
      },
      {
        titre: 'Symphonie et quatuor classiques',
        texte:
          'La symphonie organise l’orchestre en quatre mouvements ; le quatuor confie une partie indépendante à chacun des quatre archets, sans basse continue.',
      },
      {
        titre: 'Concerto baroque et concerto classique',
        texte:
          'Le concerto classique écrit l’orchestre et recherche un dialogue équilibré avec le soliste.',
      },
    ],
    exemples: [
      'Haydn, Sonate Hob. XVI:16',
      'Mozart, La Flûte enchantée',
      'Lombardini Sirmen, Quatuor op. 3 n° 2',
      'Beethoven, Quatuor op. 131',
    ],
  },
  {
    id: 'romantique',
    titre: 'Romantique',
    type: 'epoque',
    epoque: 'romantique',
    contexte:
      'Après les révolutions américaine (1776), française (1789) et haïtienne (1791), l’artiste revendique sa liberté et son individualité dans une société capitaliste naissante.',
    esthetique: [
      'Lyrisme et expression personnelle intense',
      'Formes élargies ou fragmentaires',
      'Harmonie chromatique et orchestre agrandi',
      'Piano roi, virtuosité et chant instrumental',
      'Thèmes : nature, ruines, nuit, mort, spiritualité, Moyen Âge, exotisme, héros',
      'Piano : pédale, miniature, formes libres et virtuosité de concert',
      'Symphonie : orchestre élargi, forme cyclique et poème symphonique',
    ],
    autresArts:
      'Peinture de la nature et des ruines (Friedrich), lyrisme de Delacroix, littérature de Goethe et Hugo.',
    comparaisons: [
      {
        titre: 'Lied et mélodie',
        texte:
          'Le Lied est un chant allemand intimiste ; la mélodie française cultive la déclamation et la couleur harmonique.',
      },
      {
        titre: 'Symphonie à programme et symphonie absolue',
        texte: 'La première raconte une histoire ; la seconde se veut purement musicale.',
      },
    ],
    exemples: [
      'Schubert, Gretchen am Spinnrade',
      'Chopin, Nocturne op. 9 n° 2',
      'Berlioz, Symphonie fantastique',
      'Amanda Maier, Sonate pour violon',
    ],
  },
  {
    id: 'moderne',
    titre: 'Moderne',
    type: 'epoque',
    epoque: 'moderne',
    contexte:
      'Entre 1890 et 1945, l’éclatement stylistique rompt avec le romantisme. Guerres mondiales, psychanalyse et urbanisation nourrissent de nouveaux langages.',
    esthetique: [
      'Recherche de nouveaux systèmes : impressionnisme, néoclassicisme, atonalité',
      'Timbre et rythme traités comme paramètres autonomes',
      'Formes brèves ou éclatées',
      'Rapport nouveau au texte et à l’image',
    ],
    autresArts:
      'Impressionnisme puis cubisme et expressionnisme en peinture ; symbolisme en poésie ; Ballets russes.',
    comparaisons: [
      {
        titre: 'Impressionnisme et expressionnisme',
        texte:
          'L’un privilégie la couleur et l’atmosphère, l’autre la tension et la déformation subjective.',
      },
      {
        titre: 'Néoclassicisme et atonalité',
        texte: 'Le premier revient aux formes anciennes ; la seconde abandonne la tonalité.',
      },
    ],
    exemples: [
      'Debussy, Estampes',
      'Schoenberg, Pierrot lunaire',
      'Stravinsky, Pulcinella',
      'Lili Boulanger, Reflets',
    ],
  },
  {
    id: 'contemporain',
    titre: 'Contemporain',
    type: 'epoque',
    epoque: 'contemporain',
    contexte:
      'Après 1945, les technologies du son (bande magnétique, ordinateur), la guerre froide et la remise en cause de l’œuvre fermée transforment la création.',
    esthetique: [
      'Exploration du matériau sonore et de l’espace',
      'Processus, répétition et hasard',
      'Forme ouverte et participation de l’interprète',
      'Nouvelles lutheries et supports',
    ],
    autresArts:
      'Art conceptuel, installations, cinéma expérimental, architecture et design numériques.',
    comparaisons: [
      {
        titre: 'Musique concrète et électroacoustique',
        texte:
          'La musique concrète part de sons enregistrés ; l’électroacoustique englobe ces pratiques et leur diffusion.',
      },
      {
        titre: 'Forme fermée et forme ouverte',
        texte: 'La forme fermée fixe l’œuvre ; la forme ouverte laisse des choix à l’interprète.',
      },
    ],
    exemples: [
      'Schaeffer, Étude aux chemins de fer',
      'Messiaen, Mode de valeurs et d’intensités',
      'Reich, Music for 18 Musicians',
      'Natasha Barrett, Opening',
    ],
  },
];

export const FICHES_COURANTS: FicheTheorie[] = [
  {
    id: 'impressionnisme',
    titre: 'Impressionnisme',
    type: 'courant',
    epoque: 'moderne',
    parentId: 'moderne',
    contexte:
      'Vers 1900, en réaction au romantisme, des compositeurs privilégient la sensation immédiate et la couleur sonore.',
    esthetique: [
      'Harmonies riches et flottantes, accords parallèles',
      'Gammes pentatoniques et modes anciens',
      'Timbres et résonances au premier plan',
    ],
    autresArts: 'Peinture impressionniste : lumière, touches juxtaposées, instant.',
    comparaisons: [
      {
        titre: 'Impressionnisme et romantisme',
        texte: 'L’impressionnisme dissout le récit lyrique au profit de l’atmosphère.',
      },
    ],
    exemples: ['Debussy, Pagodes'],
  },
  {
    id: 'neoclassicisme',
    titre: 'Néoclassicisme',
    type: 'courant',
    epoque: 'moderne',
    parentId: 'moderne',
    contexte:
      'Après 1918, le retour à l’ordre conduit des compositeurs à revisiter les formes baroques et classiques.',
    esthetique: [
      'Formes anciennes réutilisées (suite, concerto, ouverture)',
      'Textures transparentes et effectifs réduits',
      'Distance ironique, refus de l’effusion romantique',
    ],
    autresArts:
      'Retour à la figuration et à l’ordre en peinture et en architecture après les avant-gardes.',
    comparaisons: [
      {
        titre: 'Néoclassicisme et néoromantisme',
        texte:
          'Le néoclassicisme choisit la clarté ancienne ; le néoromantisme prolonge l’expression lyrique.',
      },
    ],
    exemples: ['Stravinsky, Pulcinella'],
  },
  {
    id: 'atonalite',
    titre: 'Atonalité',
    type: 'courant',
    epoque: 'moderne',
    parentId: 'moderne',
    contexte:
      'Au début du XXe siècle, Schoenberg abandonne la tonalité et cherche une expression sans hiérarchie de hauteurs.',
    esthetique: [
      'Absence de tonique et de fonctions tonales',
      'Dissonances non résolues',
      'Expressionnisme : intensité, fragmentation, Sprechgesang',
    ],
    autresArts: 'Expressionnisme allemand en peinture et au cinéma ; psychanalyse.',
    comparaisons: [
      {
        titre: 'Atonalité et dodécaphonisme',
        texte:
          'L’atonalité libre précède la série des douze sons, qui organise l’absence de tonalité.',
      },
    ],
    exemples: ['Schoenberg, Pierrot lunaire'],
  },
  {
    id: 'electroacoustique',
    titre: 'Musique électroacoustique',
    type: 'courant',
    epoque: 'contemporain',
    parentId: 'contemporain',
    contexte:
      'Après 1945, les studios de radio et les nouvelles technologies permettent de composer directement le son.',
    esthetique: [
      'Sons enregistrés ou synthétisés',
      'Montage, transformation, spatialisation',
      'Diffusion acousmatique sur plusieurs haut-parleurs',
    ],
    autresArts: 'Installations sonores, art vidéo, cinéma expérimental.',
    comparaisons: [
      {
        titre: 'Concrète et électronique',
        texte: 'Sons réels enregistrés d’un côté, sons synthétisés de l’autre.',
      },
    ],
    exemples: ['Schaeffer, Étude aux chemins de fer', 'Natasha Barrett, Opening'],
  },
  {
    id: 'serialisme',
    titre: 'Sérialisme intégral',
    type: 'courant',
    epoque: 'contemporain',
    parentId: 'contemporain',
    contexte:
      'Après 1945, le sérialisme étend l’organisation dodécaphonique à tous les paramètres du son.',
    esthetique: [
      'Séries de hauteurs, durées, intensités et attaques',
      'Écriture pointilliste, sans pulsation',
      'Refus de la subjectivité romantique',
    ],
    autresArts:
      'Structuralisme et mathématisation dans les arts et les sciences humaines.',
    comparaisons: [
      {
        titre: 'Sérialisme intégral et dodécaphonisme',
        texte:
          'Le dodécaphonisme organise les hauteurs ; le sérialisme intégral organise aussi durées, intensités et attaques.',
      },
    ],
    exemples: ['Messiaen, Mode de valeurs et d’intensités'],
  },
  {
    id: 'minimalisme',
    titre: 'Musique minimaliste / répétitive',
    type: 'courant',
    epoque: 'contemporain',
    parentId: 'contemporain',
    contexte:
      'Dans les années 1960–70 aux États-Unis, des compositeurs réduisent le matériau à quelques motifs répétés.',
    esthetique: [
      'Répétition et pulsation régulière',
      'Motifs courts, transformations graduelles',
      'Écoute du processus plutôt que développement dramatique',
    ],
    autresArts: 'Art minimal : répétition, sérialité, épure des formes.',
    comparaisons: [
      {
        titre: 'Minimalisme et sérialisme',
        texte:
          'Le minimalisme répète un matériau pauvre ; le sérialisme organise un matériau riche.',
      },
    ],
    exemples: ['Reich, Music for 18 Musicians'],
  },
];

export const NOTIONS_TRANSVERSALES: FicheTheorie[] = [
  {
    id: 'opera-oratorio',
    titre: 'Opéra et oratorio',
    type: 'notion',
    epoque: 'baroque',
    contexte:
      'L’opéra naît vers 1600 à Florence, dans le cercle de la Camerata et des académies ; l’oratorio se développe au XVIIe siècle comme drame sacré en concert.',
    esthetique: [
      'Opéra : mise en scène, décors, costumes, action dramatique',
      'Oratorio : chœur et solistes, texte sacré, sans scène',
      'Les deux utilisent récitatif, airs et ensembles',
    ],
    autresArts:
      'L’opéra hérite du théâtre et de la cour ; l’oratorio de la dévotion et de la salle de concert.',
    comparaisons: [
      {
        titre: 'Opéra et oratorio',
        texte:
          'Même matériau vocal et orchestral, mais l’un est joué, l’autre est donné en concert.',
      },
      {
        titre: 'Opéra italien, français et anglais',
        texte:
          'Florence et l’Italie lancent le genre ; la France résiste puis crée la tragédie lyrique ; l’Angleterre passe de Purcell au ballad opera et à l’oratorio de Haendel.',
      },
    ],
    exemples: ['Monteverdi, L’Orfeo', 'Haendel, Le Messie'],
  },
  {
    id: 'concerto',
    titre: 'Le concerto',
    type: 'notion',
    epoque: 'baroque',
    contexte:
      'Le concerto baroque oppose un ou plusieurs solistes à l’orchestre ; il devient un genre majeur de la période classique.',
    esthetique: [
      'Principe de dialogue et d’opposition',
      'Concerto grosso : groupe de solistes contre tutti',
      'Concerto de soliste : un instrument mis en valeur',
    ],
    autresArts:
      'Rhétorique et théâtralité baroques : opposition, réponse, surprise.',
    comparaisons: [
      {
        titre: 'Concerto grosso et concerto de soliste',
        texte:
          'Le premier oppose un groupe, le second un instrument seul à l’orchestre.',
      },
    ],
    exemples: ['Bach, concertos brandebourgeois'],
  },
  {
    id: 'forme-sonate',
    titre: 'La forme sonate',
    type: 'notion',
    epoque: 'classique',
    contexte:
      'La forme sonate s’impose à l’époque classique comme cadre de nombreux mouvements instrumentaux.',
    esthetique: [
      'Exposition de deux thèmes contrastants',
      'Développement, puis réexposition',
      'Équilibre et lisibilité des tensions harmoniques',
    ],
    autresArts: 'Le théâtre classique et la rhétorique : exposition, nœud, dénouement.',
    comparaisons: [
      {
        titre: 'Forme sonate et fugue',
        texte:
          'La fugue procède par imitation ; la forme sonate par exposition et développement de thèmes.',
      },
    ],
    exemples: ['Haydn, Sonate Hob. XVI:16'],
  },
  {
    id: 'lied-melodie',
    titre: 'Lied et mélodie',
    type: 'notion',
    epoque: 'romantique',
    contexte:
      'Le Lied allemand et la mélodie française fleurissent au XIXe siècle, portés par la poésie romantique.',
    esthetique: [
      'Lied : chant et piano, poème allemand, intimité',
      'Mélodie : déclamation française, harmonie raffinée',
      'Le piano devient partenaire expressif du texte',
    ],
    autresArts: 'Poésie romantique et symboliste : Goethe, Heine, Maeterlinck.',
    comparaisons: [
      {
        titre: 'Lied et mélodie',
        texte:
          'Langue, tradition et rapport au texte diffèrent, mais les deux unissent voix et piano.',
      },
    ],
    exemples: ['Schubert, Gretchen am Spinnrade', 'Lili Boulanger, Reflets'],
  },
  {
    id: 'opera-romantique',
    titre: 'L’opéra romantique',
    type: 'notion',
    epoque: 'romantique',
    contexte:
      'Au XIXe siècle, l’opéra devient un spectacle de masse. Weber ouvre l’opéra romantique allemand avec Der Freischütz (1821) ; Paris développe le grand opéra, tandis que Verdi et Wagner dominent la seconde moitié du siècle.',
    esthetique: [
      'Drame continu plutôt que suite d’airs fermés',
      'Orchestre élargi et chœurs nombreux',
      'Leitmotiv et thèmes associés aux personnages',
      'Livrets tirés de l’histoire, de la légende ou du roman',
    ],
    autresArts:
      'Littérature de Walter Scott, Victor Hugo et des romantiques allemands ; peinture historique et orientaliste.',
    comparaisons: [
      {
        titre: 'Opéra romantique et opéra classique',
        texte:
          'L’opéra classique sépare airs et récitatifs ; l’opéra romantique recherche la continuité dramatique et un orchestre expressif.',
      },
    ],
    exemples: ['Weber, Der Freischütz', 'Wagner, Tristan und Isolde', 'Verdi, La Traviata'],
  },
  {
    id: 'forme-ouverte',
    titre: 'La forme ouverte',
    type: 'notion',
    epoque: 'contemporain',
    contexte:
      'Après 1945, certains compositeurs refusent l’œuvre figée et confient des choix à l’interprète ou au hasard.',
    esthetique: [
      'Partitions mobiles ou modulables',
      'Choix laissés à l’interprète',
      'Hasard, indétermination, processus',
    ],
    autresArts: 'Art conceptuel, happening, installations participatives.',
    comparaisons: [
      {
        titre: 'Forme fermée et forme ouverte',
        texte:
          'La forme fermée fixe le déroulement ; la forme ouverte le rend variable.',
      },
    ],
    exemples: ['Stockhausen, Klavierstück XI', 'Cage, Sonatas and Interludes', 'Boulez, Sonate n° 3 (hors playlist)'],
  },
  {
    id: 'opera-aujourdhui',
    titre: 'L’opéra aujourd’hui',
    type: 'notion',
    epoque: 'contemporain',
    contexte:
      'L’opéra contemporain réinvente la scène, les technologies et la participation du public.',
    esthetique: [
      'Nouveaux espaces et scénographies',
      'Intégration de l’image, de l’électronique et du multimédia',
      'Formes participatives ou immersives',
    ],
    autresArts: 'Théâtre postdramatique, performance, installations.',
    comparaisons: [
      {
        titre: 'Opéra traditionnel et opéra aujourd’hui',
        texte:
          'Le premier repose sur une narration et une scène classiques ; le second déplace les lieux et les médias.',
      },
    ],
    exemples: ['Adams, Nixon in China', 'Saariaho, L’Amour de loin (hors playlist)'],
  },
];

export const FICHES_THEORIE: FicheTheorie[] = [
  ...FICHES_EPOQUES,
  ...FICHES_COURANTS,
  ...NOTIONS_TRANSVERSALES,
];

export const FICHE_BY_ID = Object.fromEntries(
  FICHES_THEORIE.map((fiche) => [fiche.id, fiche]),
) as Record<string, FicheTheorie>;
