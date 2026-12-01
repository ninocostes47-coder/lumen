import type { Author } from './authors';

/** Philosophes ajoutés pour couvrir la culture générale de concours. */
export const AUTHORS_EXTRA: Author[] = [
  // ---------- Antiquité ----------
  {
    id: 'parmenide', name: 'Parménide', dates: 'v. 515 – v. 450 av. J.-C.', period: 'antiquite',
    works: ['Poème « De la nature » (fragments)'],
    concepts: ['L’être et le non-être', 'La voie de la vérité et la voie de l’opinion', 'L’immobilité de l’être'],
    citations: [{ text: 'Il est nécessaire de dire et de penser que l’être est ; car il est possible d’être, et le néant n’est pas.', source: 'De la nature, fragment 6 (Diels-Kranz)' }],
  },
  {
    id: 'seneque', name: 'Sénèque', dates: 'v. 4 av. J.-C. – 65', period: 'antiquite',
    works: ['Lettres à Lucilius', 'De la brièveté de la vie', 'De la colère', 'De la tranquillité de l’âme'],
    concepts: ['Le bon usage du temps', 'La maîtrise des passions', 'Le stoïcisme romain'],
    citations: [{ text: 'Ce n’est pas que nous ayons peu de temps, c’est que nous en perdons beaucoup.', source: 'De la brièveté de la vie, I' }],
  },
  {
    id: 'marc-aurele', name: 'Marc Aurèle', dates: '121 – 180', period: 'antiquite',
    works: ['Pensées pour moi-même'],
    concepts: ['La discipline du jugement', 'La « citadelle intérieure »', 'Le cosmopolitisme stoïcien'],
    citations: [{ text: 'Bientôt tu auras tout oublié ; bientôt tous t’auront oublié.', source: 'Pensées pour moi-même, VII, 21' }],
  },
  {
    id: 'plotin', name: 'Plotin', dates: '205 – 270', period: 'antiquite',
    works: ['Ennéades (éditées par Porphyre)'],
    concepts: ['L’Un', 'L’émanation (Intellect, Âme)', 'La conversion de l’âme vers l’Un'],
    citations: [{ text: 'Ne cesse pas de sculpter ta propre statue.', source: 'Ennéades, I, 6, 9' }],
  },
  // ---------- Moyen Âge ----------
  {
    id: 'avicenne', name: 'Avicenne (Ibn Sina)', dates: '980 – 1037', period: 'medieval',
    works: ['Le Livre de la guérison', 'Le Canon de la médecine'],
    concepts: ['La distinction de l’essence et de l’existence', 'L’« homme volant »'],
    citations: [],
  },
  {
    id: 'abelard', name: 'Pierre Abélard', dates: '1079 – 1142', period: 'medieval',
    works: ['Sic et non', 'Histoire de mes malheurs', 'Éthique (Connais-toi toi-même)'],
    concepts: ['Le conceptualisme dans la querelle des universaux', 'La morale de l’intention', 'La méthode dialectique'],
    citations: [],
  },
  {
    id: 'averroes', name: 'Averroès (Ibn Rushd)', dates: '1126 – 1198', period: 'medieval',
    works: ['Discours décisif', 'Grands commentaires d’Aristote', 'L’Incohérence de l’incohérence'],
    concepts: ['L’accord de la philosophie et de la Loi religieuse', 'L’unicité de l’intellect'],
    citations: [],
  },
  {
    id: 'maimonide', name: 'Moïse Maïmonide', dates: '1138 – 1204', period: 'medieval',
    works: ['Le Guide des égarés', 'Mishné Torah'],
    concepts: ['La théologie négative', 'L’accord de la Torah et d’Aristote'],
    citations: [],
  },
  // ---------- Renaissance et âge classique ----------
  {
    id: 'erasme', name: 'Érasme', dates: 'v. 1466 – 1536', period: 'classique',
    works: ['Éloge de la folie', 'Essai sur le libre arbitre', 'Adages'],
    concepts: ['L’humanisme chrétien', 'La défense du libre arbitre contre Luther', 'L’éducation'],
    citations: [{ text: 'On ne naît pas homme, on le devient.', source: 'De pueris instituendis (traduction courante)' }],
  },
  {
    id: 'bacon', name: 'Francis Bacon', dates: '1561 – 1626', period: 'classique',
    works: ['Novum Organum', 'La Nouvelle Atlantide', 'Essais'],
    concepts: ['La méthode inductive', 'Les idoles de l’esprit', 'Le savoir comme pouvoir'],
    citations: [{ text: 'On ne commande à la nature qu’en lui obéissant.', source: 'Novum Organum, I, 3' }],
  },
  {
    id: 'malebranche', name: 'Nicolas Malebranche', dates: '1638 – 1715', period: 'classique',
    works: ['De la recherche de la vérité', 'Entretiens sur la métaphysique et sur la religion'],
    concepts: ['L’occasionnalisme', 'La vision en Dieu'],
    citations: [],
  },
  // ---------- Lumières ----------
  {
    id: 'berkeley', name: 'George Berkeley', dates: '1685 – 1753', period: 'lumieres',
    works: ['Traité des principes de la connaissance humaine', 'Trois dialogues entre Hylas et Philonous'],
    concepts: ['L’immatérialisme', '« Être, c’est être perçu »', 'La critique des idées abstraites'],
    citations: [{ text: 'Esse est percipi : être, c’est être perçu.', source: 'Traité des principes de la connaissance humaine, § 3' }],
  },
  {
    id: 'voltaire', name: 'Voltaire', dates: '1694 – 1778', period: 'lumieres',
    works: ['Lettres philosophiques', 'Candide', 'Traité sur la tolérance', 'Dictionnaire philosophique'],
    concepts: ['La tolérance', 'La critique du fanatisme', 'Le déisme'],
    citations: [{ text: 'Il faut cultiver notre jardin.', source: 'Candide, XXX' }],
  },
  {
    id: 'diderot', name: 'Denis Diderot', dates: '1713 – 1784', period: 'lumieres',
    works: ['L’Encyclopédie (avec d’Alembert)', 'Lettre sur les aveugles', 'Le Rêve de d’Alembert', 'Paradoxe sur le comédien'],
    concepts: ['Le matérialisme', 'La sensibilité de la matière', 'Le paradoxe du comédien'],
    citations: [{ text: 'Élargissez Dieu !', source: 'Additions aux Pensées philosophiques' }],
  },
  {
    id: 'condillac', name: 'Étienne Bonnot de Condillac', dates: '1714 – 1780', period: 'lumieres',
    works: ['Traité des sensations', 'Essai sur l’origine des connaissances humaines'],
    concepts: ['Le sensualisme', 'La statue animée sens après sens'],
    citations: [],
  },
  {
    id: 'smith', name: 'Adam Smith', dates: '1723 – 1790', period: 'lumieres',
    works: ['Théorie des sentiments moraux', 'Recherches sur la nature et les causes de la richesse des nations'],
    concepts: ['La sympathie', 'La main invisible', 'La division du travail'],
    citations: [{ text: 'Ce n’est pas de la bienveillance du boucher, du marchand de bière ou du boulanger que nous attendons notre dîner, mais bien du soin qu’ils apportent à leurs intérêts.', source: 'Richesse des nations, I, 2' }],
  },
  {
    id: 'bentham', name: 'Jeremy Bentham', dates: '1748 – 1832', period: 'lumieres',
    works: ['Introduction aux principes de morale et de législation', 'Panoptique'],
    concepts: ['L’utilitarisme', 'Le calcul des plaisirs et des peines', 'Le panoptique'],
    citations: [{ text: 'La nature a placé l’humanité sous le gouvernement de deux maîtres souverains, la douleur et le plaisir.', source: 'Introduction aux principes de morale et de législation, I, 1' }],
  },
  {
    id: 'condorcet', name: 'Nicolas de Condorcet', dates: '1743 – 1794', period: 'lumieres',
    works: ['Esquisse d’un tableau historique des progrès de l’esprit humain', 'Cinq mémoires sur l’instruction publique', 'Sur l’admission des femmes au droit de cité'],
    concepts: ['La perfectibilité indéfinie', 'Le progrès', 'L’instruction publique', 'Le paradoxe de Condorcet (vote)'],
    citations: [],
  },
  // ---------- XIXe siècle ----------
  {
    id: 'comte', name: 'Auguste Comte', dates: '1798 – 1857', period: 'xixe',
    works: ['Cours de philosophie positive', 'Discours sur l’esprit positif'],
    concepts: ['La loi des trois états', 'Le positivisme', 'La classification des sciences'],
    citations: [{ text: 'Science, d’où prévoyance ; prévoyance, d’où action.', source: 'Cours de philosophie positive, 2e leçon' }],
  },
  {
    id: 'tocqueville', name: 'Alexis de Tocqueville', dates: '1805 – 1859', period: 'xixe',
    works: ['De la démocratie en Amérique', 'L’Ancien Régime et la Révolution'],
    concepts: ['L’égalité des conditions', 'La tyrannie de la majorité', 'Le despotisme doux'],
    citations: [],
  },
  {
    id: 'feuerbach', name: 'Ludwig Feuerbach', dates: '1804 – 1872', period: 'xixe',
    works: ['L’Essence du christianisme'],
    concepts: ['L’aliénation religieuse', 'Dieu comme projection de l’essence humaine'],
    citations: [],
  },
  {
    id: 'james', name: 'William James', dates: '1842 – 1910', period: 'xixe',
    works: ['Principes de psychologie', 'Le Pragmatisme', 'Les Formes multiples de l’expérience religieuse'],
    concepts: ['Le pragmatisme', 'Le courant de conscience', 'La volonté de croire'],
    citations: [],
  },
  {
    id: 'frege', name: 'Gottlob Frege', dates: '1848 – 1925', period: 'xixe',
    works: ['Les Fondements de l’arithmétique', '« Sens et dénotation »'],
    concepts: ['La distinction du sens et de la dénotation', 'Le logicisme'],
    citations: [],
  },
  // ---------- XXe siècle et contemporain ----------
  {
    id: 'alain', name: 'Alain', dates: '1868 – 1951', period: 'xxe',
    works: ['Propos sur le bonheur', 'Éléments de philosophie', 'Système des beaux-arts'],
    concepts: ['Le bonheur comme volonté', 'Le jugement', 'L’art comme œuvre de métier'],
    citations: [{ text: 'Le pessimisme est d’humeur ; l’optimisme est de volonté.', source: 'Propos sur le bonheur' }],
  },
  {
    id: 'russell', name: 'Bertrand Russell', dates: '1872 – 1970', period: 'xxe',
    works: ['Problèmes de philosophie', 'Principia Mathematica (avec Whitehead)', '« De la dénotation »'],
    concepts: ['La théorie des descriptions', 'Le paradoxe des ensembles', 'L’atomisme logique'],
    citations: [],
  },
  {
    id: 'bachelard', name: 'Gaston Bachelard', dates: '1884 – 1962', period: 'xxe',
    works: ['La Formation de l’esprit scientifique', 'Le Nouvel Esprit scientifique', 'La Poétique de l’espace'],
    concepts: ['L’obstacle épistémologique', 'La rupture épistémologique', 'L’imagination matérielle'],
    citations: [{ text: 'Rien ne va de soi. Rien n’est donné. Tout est construit.', source: 'La Formation de l’esprit scientifique, I' }],
  },
  {
    id: 'popper', name: 'Karl Popper', dates: '1902 – 1994', period: 'xxe',
    works: ['La Logique de la découverte scientifique', 'La Société ouverte et ses ennemis', 'Conjectures et réfutations'],
    concepts: ['La réfutabilité', 'L’asymétrie entre vérification et réfutation', 'La société ouverte'],
    citations: [],
  },
  {
    id: 'jonas', name: 'Hans Jonas', dates: '1903 – 1993', period: 'xxe',
    works: ['Le Principe responsabilité'],
    concepts: ['La responsabilité envers les générations futures', 'L’heuristique de la peur'],
    citations: [{ text: 'Agis de façon que les effets de ton action soient compatibles avec la permanence d’une vie authentiquement humaine sur terre.', source: 'Le Principe responsabilité, I' }],
  },
  {
    id: 'weil', name: 'Simone Weil', dates: '1909 – 1943', period: 'xxe',
    works: ['L’Enracinement', 'La Pesanteur et la grâce', 'La Condition ouvrière'],
    concepts: ['L’attention', 'L’enracinement', 'Le malheur', 'La décréation'],
    citations: [{ text: 'L’attention est la forme la plus rare et la plus pure de la générosité.', source: 'Lettre à Joë Bousquet (1942)' }],
  },
  {
    id: 'camus', name: 'Albert Camus', dates: '1913 – 1960', period: 'xxe',
    works: ['Le Mythe de Sisyphe', 'L’Homme révolté', 'L’Étranger'],
    concepts: ['L’absurde', 'La révolte', 'La mesure'],
    citations: [{ text: 'Il faut imaginer Sisyphe heureux.', source: 'Le Mythe de Sisyphe' }],
  },
  {
    id: 'ricoeur', name: 'Paul Ricœur', dates: '1913 – 2005', period: 'xxe',
    works: ['Temps et récit', 'Soi-même comme un autre', 'La Mémoire, l’histoire, l’oubli'],
    concepts: ['L’identité narrative', 'L’herméneutique', 'L’idem et l’ipse'],
    citations: [{ text: 'Visée de la « vie bonne » avec et pour autrui dans des institutions justes.', source: 'Soi-même comme un autre, 7e étude' }],
  },
  {
    id: 'kuhn', name: 'Thomas Kuhn', dates: '1922 – 1996', period: 'xxe',
    works: ['La Structure des révolutions scientifiques'],
    concepts: ['Le paradigme', 'La science normale', 'L’incommensurabilité'],
    citations: [],
  },
  {
    id: 'fanon', name: 'Frantz Fanon', dates: '1925 – 1961', period: 'xxe',
    works: ['Peau noire, masques blancs', 'Les Damnés de la terre'],
    concepts: ['L’aliénation coloniale', 'Le regard colonial', 'La décolonisation'],
    citations: [],
  },
  {
    id: 'glissant', name: 'Édouard Glissant', dates: '1928 – 2011', period: 'xxe',
    works: ['Poétique de la Relation', 'Traité du Tout-Monde', 'Le Discours antillais'],
    concepts: ['La créolisation', 'Le Tout-Monde', 'Le droit à l’opacité'],
    citations: [],
  },
  {
    id: 'habermas', name: 'Jürgen Habermas', dates: 'né en 1929', period: 'xxe',
    works: ['L’Espace public', 'Théorie de l’agir communicationnel', 'De l’éthique de la discussion'],
    concepts: ['L’agir communicationnel', 'L’éthique de la discussion', 'L’espace public'],
    citations: [],
  },
  {
    id: 'derrida', name: 'Jacques Derrida', dates: '1930 – 2004', period: 'xxe',
    works: ['De la grammatologie', 'L’Écriture et la différence', 'Spectres de Marx'],
    concepts: ['La déconstruction', 'La différance', 'La critique du logocentrisme'],
    citations: [{ text: 'Il n’y a pas de hors-texte.', source: 'De la grammatologie' }],
  },
  {
    id: 'lyotard', name: 'Jean-François Lyotard', dates: '1924 – 1998', period: 'xxe',
    works: ['La Condition postmoderne', 'Le Différend'],
    concepts: ['La fin des grands récits', 'La postmodernité', 'Le différend'],
    citations: [],
  },
  {
    id: 'gilligan', name: 'Carol Gilligan', dates: 'née en 1936', period: 'xxe',
    works: ['Une voix différente'],
    concepts: ['L’éthique du care', 'La critique de la morale de la justice de Kohlberg'],
    citations: [],
  },
  {
    id: 'latour', name: 'Bruno Latour', dates: '1947 – 2022', period: 'xxe',
    works: ['Nous n’avons jamais été modernes', 'Politiques de la nature', 'Où atterrir ?'],
    concepts: ['La théorie de l’acteur-réseau', 'Les hybrides de nature et de culture', 'Le parlement des choses'],
    citations: [],
  },
  {
    id: 'butler', name: 'Judith Butler', dates: 'née en 1956', period: 'xxe',
    works: ['Trouble dans le genre', 'Ces corps qui comptent'],
    concepts: ['La performativité du genre', 'La critique de la naturalisation du sexe'],
    citations: [],
  },
  {
    id: 'gadamer', name: 'Hans-Georg Gadamer', dates: '1900 – 2002', period: 'xxe',
    works: ['Vérité et méthode', 'L’Art de comprendre'],
    concepts: ['L’herméneutique philosophique', 'La fusion des horizons', 'La réhabilitation du préjugé'],
    citations: [],
  },
  {
    id: 'nagel', name: 'Thomas Nagel', dates: 'né en 1937', period: 'xxe',
    works: ['« Quel effet cela fait-il d’être une chauve-souris ? »', 'Le Point de vue de nulle part', 'L’Esprit et le cosmos'],
    concepts: ['Le caractère subjectif de l’expérience', 'Le point de vue de nulle part', 'La chance morale'],
    citations: [],
  },
  {
    id: 'singer', name: 'Peter Singer', dates: 'né en 1946', period: 'xxe',
    works: ['La Libération animale', 'Questions d’éthique pratique'],
    concepts: ['Le spécisme', 'L’utilitarisme des préférences', 'L’altruisme efficace'],
    citations: [],
  },
];

/** Année de naissance (négative avant J.-C.), pour la frise chronologique et l'ordre de la Bibliothèque. */
export const BORN: Record<string, number> = {
  heraclite: -540, parmenide: -515, socrate: -470, platon: -428, aristote: -384, epicure: -341, seneque: -4,
  epictete: 50, 'marc-aurele': 121, plotin: 205, augustin: 354, avicenne: 980, anselme: 1033, abelard: 1079,
  averroes: 1126, maimonide: 1138, thomas: 1225, ockham: 1285, erasme: 1466, machiavel: 1469, montaigne: 1533,
  bacon: 1561, hobbes: 1588, descartes: 1596, pascal: 1623, spinoza: 1632, locke: 1632, malebranche: 1638,
  leibniz: 1646, berkeley: 1685, montesquieu: 1689, voltaire: 1694, hume: 1711, rousseau: 1712, diderot: 1713,
  condillac: 1714, smith: 1723, kant: 1724, bentham: 1748, hegel: 1770, schopenhauer: 1788, comte: 1798,
  feuerbach: 1804, tocqueville: 1805, mill: 1806, kierkegaard: 1813, marx: 1818, james: 1842, nietzsche: 1844,
  frege: 1848, freud: 1856, durkheim: 1858, bergson: 1859, husserl: 1859, weber: 1864, alain: 1868, russell: 1872,
  bachelard: 1884, heidegger: 1889, wittgenstein: 1889, benjamin: 1892, popper: 1902, adorno: 1903, jonas: 1903,
  sartre: 1905, arendt: 1906, levinas: 1906, beauvoir: 1908, 'merleau-ponty': 1908, 'levi-strauss': 1908,
  weil: 1909, camus: 1913, ricoeur: 1913, barthes: 1915, bazin: 1918, rawls: 1921, kuhn: 1922, lyotard: 1924,
  deleuze: 1925, fanon: 1925, foucault: 1926, cavell: 1926, glissant: 1928, habermas: 1929, derrida: 1930,
  bourdieu: 1930, gilligan: 1936, condorcet: 1743, gadamer: 1900, nagel: 1937, singer: 1946, ranciere: 1940, latour: 1947, butler: 1956,
};

/** Réponses acceptées pour « Qui a dit ? », quand le nom complet ou le dernier mot ne suffisent pas. */
export const ALIASES: Record<string, string[]> = {
  augustin: ['Augustin', 'saint Augustin', 'Augustin d’Hippone'],
  anselme: ['Anselme', 'saint Anselme', 'Anselme de Cantorbéry'],
  thomas: ['Thomas d’Aquin', 'saint Thomas', 'Thomas'],
  ockham: ['Ockham', 'Guillaume d’Ockham', 'Occam'],
  hegel: ['Hegel'],
  avicenne: ['Avicenne', 'Ibn Sina'],
  averroes: ['Averroès', 'Ibn Rushd'],
  maimonide: ['Maïmonide'],
  'marc-aurele': ['Marc Aurèle', 'Marc-Aurèle'],
  'merleau-ponty': ['Merleau-Ponty', 'Maurice Merleau-Ponty'],
  'levi-strauss': ['Lévi-Strauss', 'Claude Lévi-Strauss'],
  beauvoir: ['Simone de Beauvoir', 'Beauvoir', 'de Beauvoir'],
  tocqueville: ['Tocqueville', 'Alexis de Tocqueville'],
  condillac: ['Condillac'],
  weil: ['Simone Weil', 'Weil'],
};
