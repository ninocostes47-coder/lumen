import type { PeriodId } from '../game/types';
import { AUTHORS_EXTRA, BORN } from './authors-extra';

/**
 * BIBLIOTHÈQUE DES PHILOSOPHES — les cartes à collectionner.
 * Chaque carte se révèle au fil des bonnes réponses sur l'auteur :
 *   bronze → œuvres et concepts · argent → citations · or → carte maîtrisée.
 * Les citations sont données avec leur source, pour pouvoir être réutilisées en dissertation.
 */

export interface Citation {
  text: string;
  source: string;
}

export interface Author {
  id: string;
  name: string;
  dates: string;
  period: PeriodId;
  works: string[];
  concepts: string[];
  citations: Citation[];
}

const BASE_AUTHORS: Author[] = [
  // ---------- Antiquité ----------
  {
    id: 'heraclite', name: 'Héraclite', dates: 'v. 540 – v. 480 av. J.-C.', period: 'antiquite',
    works: ['Fragments (transmis par d’autres auteurs)'],
    concepts: ['Le devenir, « tout s’écoule »', 'Le logos', 'L’unité des contraires'],
    citations: [{ text: 'On ne peut pas entrer deux fois dans le même fleuve.', source: 'Fragment 91 (Diels-Kranz)' }],
  },
  {
    id: 'socrate', name: 'Socrate', dates: '470 – 399 av. J.-C.', period: 'antiquite',
    works: ['Aucune : connu par Platon, Xénophon et Aristophane'],
    concepts: ['La maïeutique', 'L’ironie socratique', '« Nul n’est méchant volontairement »', '« Connais-toi toi-même »'],
    citations: [
      { text: 'Une vie sans examen ne vaut pas la peine d’être vécue.', source: 'Platon, Apologie de Socrate, 38a' },
      { text: 'Ce que je ne sais pas, je ne crois pas non plus le savoir.', source: 'Platon, Apologie de Socrate, 21d' },
    ],
  },
  {
    id: 'platon', name: 'Platon', dates: '428 – 348 av. J.-C.', period: 'antiquite',
    works: ['La République', 'Le Banquet', 'Phédon', 'Ménon', 'Théétète', 'Gorgias'],
    concepts: ['Les Idées (ou Formes)', 'La réminiscence', 'L’allégorie de la caverne', 'La mimèsis', 'Le philosophe-roi'],
    citations: [
      { text: 'L’étonnement est la marque d’un philosophe ; la philosophie n’a pas d’autre origine.', source: 'Théétète, 155d' },
      { text: 'Penser, c’est le dialogue intérieur et silencieux de l’âme avec elle-même.', source: 'Le Sophiste, 263e' },
    ],
  },
  {
    id: 'aristote', name: 'Aristote', dates: '384 – 322 av. J.-C.', period: 'antiquite',
    works: ['Éthique à Nicomaque', 'Politique', 'Métaphysique', 'Physique', 'Poétique'],
    concepts: ['L’acte et la puissance', 'Les quatre causes', 'Le juste milieu', 'La phronèsis', 'La catharsis'],
    citations: [
      { text: 'L’homme est par nature un animal politique.', source: 'Politique, I, 2' },
      { text: 'Tous les hommes désirent naturellement savoir.', source: 'Métaphysique, A, 1' },
    ],
  },
  {
    id: 'epicure', name: 'Épicure', dates: '341 – 270 av. J.-C.', period: 'antiquite',
    works: ['Lettre à Ménécée', 'Lettre à Hérodote', 'Maximes capitales'],
    concepts: ['L’ataraxie', 'Le tétrapharmakon', 'La classification des désirs', 'L’atomisme'],
    citations: [{ text: 'La mort n’est rien pour nous.', source: 'Lettre à Ménécée' }],
  },
  {
    id: 'epictete', name: 'Épictète', dates: 'v. 50 – v. 130', period: 'antiquite',
    works: ['Manuel (rédigé par son disciple Arrien)', 'Entretiens'],
    concepts: ['Ce qui dépend de nous et ce qui n’en dépend pas', 'La liberté intérieure', 'Le stoïcisme'],
    citations: [{ text: 'Ce qui trouble les hommes, ce ne sont pas les choses, mais les jugements qu’ils portent sur les choses.', source: 'Manuel, V' }],
  },
  // ---------- Antiquité tardive et Moyen Âge ----------
  {
    id: 'augustin', name: 'Augustin d’Hippone', dates: '354 – 430', period: 'medieval',
    works: ['Les Confessions', 'La Cité de Dieu', 'De la Trinité'],
    concepts: ['Le temps comme distension de l’âme', 'Les deux cités', 'L’illumination', 'La grâce'],
    citations: [{ text: 'Qu’est-ce donc que le temps ? Si personne ne me le demande, je le sais ; mais si on me le demande et que je veuille l’expliquer, je ne le sais plus.', source: 'Confessions, XI, 14' }],
  },
  {
    id: 'anselme', name: 'Anselme de Cantorbéry', dates: '1033 – 1109', period: 'medieval',
    works: ['Proslogion', 'Monologion'],
    concepts: ['L’argument ontologique', '« La foi cherchant l’intelligence »'],
    citations: [{ text: 'Je crois pour comprendre.', source: 'Proslogion, I (credo ut intelligam)' }],
  },
  {
    id: 'thomas', name: 'Thomas d’Aquin', dates: '1225 – 1274', period: 'medieval',
    works: ['Somme théologique', 'Somme contre les Gentils'],
    concepts: ['Les cinq voies', 'L’accord de la foi et de la raison', 'La loi naturelle'],
    citations: [{ text: 'La grâce ne supprime pas la nature, mais la parfait.', source: 'Somme théologique, I, q. 1, a. 8' }],
  },
  {
    id: 'ockham', name: 'Guillaume d’Ockham', dates: 'v. 1285 – 1347', period: 'medieval',
    works: ['Somme de logique'],
    concepts: ['Le nominalisme', 'Le rasoir d’Ockham (principe d’économie)'],
    citations: [{ text: 'Il ne faut pas multiplier les entités sans nécessité.', source: 'Formule traditionnelle du « rasoir », inspirée d’Ockham' }],
  },
  // ---------- Renaissance et âge classique ----------
  {
    id: 'machiavel', name: 'Nicolas Machiavel', dates: '1469 – 1527', period: 'classique',
    works: ['Le Prince', 'Discours sur la première décade de Tite-Live'],
    concepts: ['La virtù', 'La fortuna', 'L’autonomie du politique'],
    citations: [{ text: 'Il est beaucoup plus sûr d’être craint que d’être aimé.', source: 'Le Prince, XVII' }],
  },
  {
    id: 'montaigne', name: 'Michel de Montaigne', dates: '1533 – 1592', period: 'classique',
    works: ['Essais'],
    concepts: ['Le scepticisme, « Que sais-je ? »', 'La peinture de soi', 'Le relativisme culturel (« Des cannibales »)'],
    citations: [
      { text: 'Chaque homme porte la forme entière de l’humaine condition.', source: 'Essais, III, 2' },
      { text: 'Que philosopher, c’est apprendre à mourir.', source: 'Essais, I, 20 (titre)' },
    ],
  },
  {
    id: 'descartes', name: 'René Descartes', dates: '1596 – 1650', period: 'classique',
    works: ['Discours de la méthode', 'Méditations métaphysiques', 'Les Passions de l’âme', 'Principes de la philosophie'],
    concepts: ['Le doute méthodique', 'Le cogito', 'Le dualisme de l’âme et du corps', 'Le malin génie', 'Les idées claires et distinctes'],
    citations: [
      { text: 'Le bon sens est la chose du monde la mieux partagée.', source: 'Discours de la méthode, I' },
      { text: 'Nous rendre comme maîtres et possesseurs de la nature.', source: 'Discours de la méthode, VI' },
    ],
  },
  {
    id: 'hobbes', name: 'Thomas Hobbes', dates: '1588 – 1679', period: 'classique',
    works: ['Léviathan', 'Du citoyen (De Cive)'],
    concepts: ['L’état de nature', 'La guerre de tous contre tous', 'Le contrat social', 'Le souverain'],
    citations: [{ text: 'L’homme est un loup pour l’homme.', source: 'Du citoyen, épître dédicatoire (reprenant Plaute)' }],
  },
  {
    id: 'pascal', name: 'Blaise Pascal', dates: '1623 – 1662', period: 'classique',
    works: ['Pensées', 'Les Provinciales', 'De l’esprit géométrique'],
    concepts: ['Le divertissement', 'Le pari', 'Les trois ordres', 'Esprit de géométrie et esprit de finesse'],
    citations: [
      { text: 'Le cœur a ses raisons que la raison ne connaît point.', source: 'Pensées (Brunschvicg 277)' },
      { text: 'L’homme n’est qu’un roseau, le plus faible de la nature ; mais c’est un roseau pensant.', source: 'Pensées (Brunschvicg 347)' },
    ],
  },
  {
    id: 'spinoza', name: 'Baruch Spinoza', dates: '1632 – 1677', period: 'classique',
    works: ['Éthique', 'Traité théologico-politique', 'Traité de la réforme de l’entendement'],
    concepts: ['Deus sive Natura', 'Le conatus', 'Les affects (joie, tristesse)', 'La liberté comme connaissance de la nécessité'],
    citations: [
      { text: 'Nous ne désirons pas une chose parce que nous la jugeons bonne ; au contraire, nous la jugeons bonne parce que nous la désirons.', source: 'Éthique, III, prop. 9, scolie' },
      { text: 'Les hommes se croient libres parce qu’ils ont conscience de leurs actions et ignorent les causes qui les déterminent.', source: 'Éthique, III, prop. 2, scolie (formulation résumée)' },
    ],
  },
  {
    id: 'locke', name: 'John Locke', dates: '1632 – 1704', period: 'classique',
    works: ['Essai sur l’entendement humain', 'Second traité du gouvernement civil', 'Lettre sur la tolérance'],
    concepts: ['L’empirisme', 'L’esprit comme « table rase »', 'La propriété fondée sur le travail', 'L’identité personnelle'],
    citations: [{ text: 'Là où il n’y a pas de loi, il n’y a pas de liberté.', source: 'Second traité du gouvernement civil, § 57' }],
  },
  {
    id: 'leibniz', name: 'Gottfried Wilhelm Leibniz', dates: '1646 – 1716', period: 'classique',
    works: ['Monadologie', 'Essais de théodicée', 'Nouveaux essais sur l’entendement humain'],
    concepts: ['La monade', 'L’harmonie préétablie', 'Le principe de raison suffisante', 'Le meilleur des mondes possibles'],
    citations: [{ text: 'Pourquoi il y a plutôt quelque chose que rien ?', source: 'Principes de la nature et de la grâce, § 7' }],
  },
  // ---------- Lumières ----------
  {
    id: 'montesquieu', name: 'Montesquieu', dates: '1689 – 1755', period: 'lumieres',
    works: ['De l’esprit des lois', 'Lettres persanes'],
    concepts: ['La séparation des pouvoirs', 'L’esprit général d’une nation'],
    citations: [{ text: 'Il faut que, par la disposition des choses, le pouvoir arrête le pouvoir.', source: 'De l’esprit des lois, XI, 4' }],
  },
  {
    id: 'hume', name: 'David Hume', dates: '1711 – 1776', period: 'lumieres',
    works: ['Traité de la nature humaine', 'Enquête sur l’entendement humain', 'De la norme du goût'],
    concepts: ['Le problème de l’induction', 'La causalité comme habitude', 'Le moi comme faisceau de perceptions', 'La distinction être / devoir-être'],
    citations: [{ text: 'La raison est, et ne doit qu’être, l’esclave des passions.', source: 'Traité de la nature humaine, II, 3, 3' }],
  },
  {
    id: 'rousseau', name: 'Jean-Jacques Rousseau', dates: '1712 – 1778', period: 'lumieres',
    works: ['Du contrat social', 'Discours sur l’origine de l’inégalité', 'Émile'],
    concepts: ['La volonté générale', 'La perfectibilité', 'La pitié', 'L’état de nature'],
    citations: [
      { text: 'L’homme est né libre, et partout il est dans les fers.', source: 'Du contrat social, I, 1' },
      { text: 'L’obéissance à la loi qu’on s’est prescrite est liberté.', source: 'Du contrat social, I, 8' },
    ],
  },
  {
    id: 'kant', name: 'Emmanuel Kant', dates: '1724 – 1804', period: 'lumieres',
    works: ['Critique de la raison pure', 'Fondements de la métaphysique des mœurs', 'Critique de la raison pratique', 'Critique de la faculté de juger', 'Qu’est-ce que les Lumières ?'],
    concepts: ['La révolution copernicienne', 'L’a priori et le transcendantal', 'L’impératif catégorique', 'Le beau et le sublime'],
    citations: [
      { text: 'Sapere aude ! Aie le courage de te servir de ton propre entendement.', source: 'Qu’est-ce que les Lumières ?' },
      { text: 'Agis uniquement d’après la maxime qui fait que tu peux vouloir en même temps qu’elle devienne une loi universelle.', source: 'Fondements de la métaphysique des mœurs, II' },
    ],
  },
  // ---------- XIXe siècle ----------
  {
    id: 'hegel', name: 'G. W. F. Hegel', dates: '1770 – 1831', period: 'xixe',
    works: ['Phénoménologie de l’esprit', 'Principes de la philosophie du droit', 'Esthétique', 'Leçons sur la philosophie de l’histoire'],
    concepts: ['La dialectique', 'L’Aufhebung', 'Le maître et l’esclave', 'L’Esprit absolu', 'La « fin de l’art »'],
    citations: [
      { text: 'Ce qui est rationnel est réel ; et ce qui est réel est rationnel.', source: 'Principes de la philosophie du droit, préface' },
      { text: 'Rien de grand ne s’est accompli dans le monde sans passion.', source: 'Leçons sur la philosophie de l’histoire, introduction' },
    ],
  },
  {
    id: 'schopenhauer', name: 'Arthur Schopenhauer', dates: '1788 – 1860', period: 'xixe',
    works: ['Le Monde comme volonté et comme représentation'],
    concepts: ['La volonté', 'Le pessimisme', 'L’art comme délivrance', 'La musique, image de la volonté'],
    citations: [{ text: 'La vie oscille donc, comme un pendule, de droite à gauche, de la souffrance à l’ennui.', source: 'Le Monde comme volonté et comme représentation, IV, § 57' }],
  },
  {
    id: 'kierkegaard', name: 'Søren Kierkegaard', dates: '1813 – 1855', period: 'xixe',
    works: ['Ou bien… ou bien', 'Crainte et tremblement', 'Le Concept d’angoisse'],
    concepts: ['Les stades esthétique, éthique et religieux', 'L’angoisse', 'Le saut de la foi', 'L’individu singulier'],
    citations: [{ text: 'L’angoisse est le vertige de la liberté.', source: 'Le Concept d’angoisse' }],
  },
  {
    id: 'marx', name: 'Karl Marx', dates: '1818 – 1883', period: 'xixe',
    works: ['Le Capital', 'Manifeste du parti communiste (avec Engels)', 'Manuscrits de 1844', 'Thèses sur Feuerbach'],
    concepts: ['La lutte des classes', 'L’aliénation', 'La plus-value', 'Infrastructure et superstructure', 'L’idéologie'],
    citations: [
      { text: 'Les philosophes n’ont fait qu’interpréter le monde de différentes manières ; ce qui importe, c’est de le transformer.', source: 'Thèses sur Feuerbach, XI' },
      { text: 'La religion est le soupir de la créature opprimée […]. Elle est l’opium du peuple.', source: 'Critique de la philosophie du droit de Hegel, introduction' },
    ],
  },
  {
    id: 'mill', name: 'John Stuart Mill', dates: '1806 – 1873', period: 'xixe',
    works: ['De la liberté', 'L’Utilitarisme', 'De l’assujettissement des femmes'],
    concepts: ['L’utilitarisme', 'Le principe de non-nuisance', 'La qualité des plaisirs'],
    citations: [{ text: 'Il vaut mieux être un homme insatisfait qu’un porc satisfait ; il vaut mieux être Socrate insatisfait qu’un imbécile satisfait.', source: 'L’Utilitarisme, II' }],
  },
  {
    id: 'nietzsche', name: 'Friedrich Nietzsche', dates: '1844 – 1900', period: 'xixe',
    works: ['La Naissance de la tragédie', 'Le Gai Savoir', 'Ainsi parlait Zarathoustra', 'Généalogie de la morale', 'Par-delà bien et mal'],
    concepts: ['L’apollinien et le dionysiaque', 'La mort de Dieu', 'La volonté de puissance', 'L’éternel retour', 'Le ressentiment'],
    citations: [
      { text: 'Dieu est mort ! Dieu reste mort ! Et c’est nous qui l’avons tué !', source: 'Le Gai Savoir, § 125' },
      { text: 'Nous avons l’art afin de ne pas mourir de la vérité.', source: 'Fragments posthumes, 1888' },
    ],
  },
  {
    id: 'freud', name: 'Sigmund Freud', dates: '1856 – 1939', period: 'xxe',
    works: ['L’Interprétation du rêve', 'Introduction à la psychanalyse', 'Malaise dans la civilisation', 'Le Moi et le Ça'],
    concepts: ['L’inconscient', 'Le refoulement', 'Le ça, le moi, le surmoi', 'La sublimation'],
    citations: [
      { text: 'Le moi n’est pas maître dans sa propre maison.', source: 'Une difficulté de la psychanalyse (1917)' },
      { text: 'L’interprétation du rêve est la voie royale qui mène à la connaissance de l’inconscient.', source: 'L’Interprétation du rêve, VII' },
    ],
  },
  {
    id: 'durkheim', name: 'Émile Durkheim', dates: '1858 – 1917', period: 'xixe',
    works: ['Les Règles de la méthode sociologique', 'Le Suicide', 'Les Formes élémentaires de la vie religieuse'],
    concepts: ['Le fait social', 'L’anomie', 'Le sacré et le profane'],
    citations: [{ text: 'La première règle et la plus fondamentale est de considérer les faits sociaux comme des choses.', source: 'Les Règles de la méthode sociologique, II' }],
  },
  // ---------- XXe siècle et contemporain ----------
  {
    id: 'bergson', name: 'Henri Bergson', dates: '1859 – 1941', period: 'xxe',
    works: ['Essai sur les données immédiates de la conscience', 'Matière et mémoire', 'L’Évolution créatrice', 'Le Rire'],
    concepts: ['La durée', 'L’intuition', 'L’élan vital', 'Le « mécanisme cinématographique de la pensée »'],
    citations: [{ text: 'Du mécanique plaqué sur du vivant.', source: 'Le Rire, I' }],
  },
  {
    id: 'weber', name: 'Max Weber', dates: '1864 – 1920', period: 'xxe',
    works: ['L’Éthique protestante et l’esprit du capitalisme', 'Le Savant et le politique', 'Économie et société'],
    concepts: ['Le désenchantement du monde', 'L’éthique de conviction et l’éthique de responsabilité', 'Le monopole de la violence légitime', 'L’idéal-type'],
    citations: [{ text: 'L’État est cette communauté humaine qui, dans les limites d’un territoire déterminé, revendique avec succès pour son propre compte le monopole de la violence physique légitime.', source: 'Le Savant et le politique' }],
  },
  {
    id: 'husserl', name: 'Edmund Husserl', dates: '1859 – 1938', period: 'xxe',
    works: ['Recherches logiques', 'Idées directrices pour une phénoménologie', 'Méditations cartésiennes', 'La Crise des sciences européennes'],
    concepts: ['L’intentionnalité', 'L’épochè', 'La réduction phénoménologique', 'Le monde de la vie'],
    citations: [{ text: 'Nous voulons retourner aux choses mêmes.', source: 'Recherches logiques, introduction' }],
  },
  {
    id: 'heidegger', name: 'Martin Heidegger', dates: '1889 – 1976', period: 'xxe',
    works: ['Être et Temps', 'L’Origine de l’œuvre d’art', 'La Question de la technique', 'Lettre sur l’humanisme'],
    concepts: ['Le Dasein', 'L’être-pour-la-mort', 'L’oubli de l’être', 'Le Gestell (arraisonnement)'],
    citations: [{ text: 'Le langage est la maison de l’être.', source: 'Lettre sur l’humanisme' }],
  },
  {
    id: 'wittgenstein', name: 'Ludwig Wittgenstein', dates: '1889 – 1951', period: 'xxe',
    works: ['Tractatus logico-philosophicus', 'Recherches philosophiques', 'De la certitude'],
    concepts: ['Les jeux de langage', 'La forme de vie', 'Les airs de famille', 'La signification comme usage'],
    citations: [
      { text: 'Les limites de mon langage signifient les limites de mon monde.', source: 'Tractatus, 5.6' },
      { text: 'Sur ce dont on ne peut parler, il faut garder le silence.', source: 'Tractatus, 7' },
    ],
  },
  {
    id: 'benjamin', name: 'Walter Benjamin', dates: '1892 – 1940', period: 'xxe',
    works: ['L’Œuvre d’art à l’époque de sa reproductibilité technique', 'Sur le concept d’histoire', 'Paris, capitale du XIXe siècle'],
    concepts: ['L’aura', 'La reproductibilité technique', 'La valeur cultuelle et la valeur d’exposition', 'L’effet de choc'],
    citations: [{ text: 'L’unique apparition d’un lointain, si proche soit-il.', source: 'Définition de l’aura, L’Œuvre d’art à l’époque de sa reproductibilité technique' }],
  },
  {
    id: 'sartre', name: 'Jean-Paul Sartre', dates: '1905 – 1980', period: 'xxe',
    works: ['L’Être et le Néant', 'L’existentialisme est un humanisme', 'L’Imaginaire', 'La Nausée'],
    concepts: ['L’existence précède l’essence', 'La mauvaise foi', 'L’en-soi et le pour-soi', 'Le regard d’autrui'],
    citations: [
      { text: 'L’homme est condamné à être libre.', source: 'L’existentialisme est un humanisme' },
      { text: 'L’enfer, c’est les autres.', source: 'Huis clos, scène 5' },
    ],
  },
  {
    id: 'arendt', name: 'Hannah Arendt', dates: '1906 – 1975', period: 'xxe',
    works: ['Les Origines du totalitarisme', 'Condition de l’homme moderne', 'Eichmann à Jérusalem', 'La Crise de la culture'],
    concepts: ['La banalité du mal', 'Travail, œuvre et action', 'La natalité', 'Le totalitarisme'],
    citations: [{ text: 'Le sens de la politique est la liberté.', source: 'Qu’est-ce que la politique ?' }],
  },
  {
    id: 'levinas', name: 'Emmanuel Levinas', dates: '1906 – 1995', period: 'xxe',
    works: ['Totalité et Infini', 'Autrement qu’être ou au-delà de l’essence', 'Éthique et infini'],
    concepts: ['Le visage', 'L’éthique comme philosophie première', 'L’infini', 'La responsabilité pour autrui'],
    citations: [],
  },
  {
    id: 'merleau-ponty', name: 'Maurice Merleau-Ponty', dates: '1908 – 1961', period: 'xxe',
    works: ['Phénoménologie de la perception', 'Sens et non-sens', 'L’Œil et l’Esprit', 'Le Visible et l’invisible'],
    concepts: ['Le corps propre', 'La perception', 'La chair', 'Le cinéma comme art de la perception'],
    citations: [
      { text: 'Le peintre « apporte son corps », dit Valéry.', source: 'L’Œil et l’Esprit, I' },
      { text: 'Un film ne se pense pas, il se perçoit.', source: 'Le cinéma et la nouvelle psychologie (Sens et non-sens)' },
    ],
  },
  {
    id: 'beauvoir', name: 'Simone de Beauvoir', dates: '1908 – 1986', period: 'xxe',
    works: ['Le Deuxième Sexe', 'Pour une morale de l’ambiguïté'],
    concepts: ['La construction sociale de la féminité', 'L’ambiguïté de l’existence', 'L’Autre'],
    citations: [{ text: 'On ne naît pas femme : on le devient.', source: 'Le Deuxième Sexe, II' }],
  },
  {
    id: 'levi-strauss', name: 'Claude Lévi-Strauss', dates: '1908 – 2009', period: 'xxe',
    works: ['Les Structures élémentaires de la parenté', 'Tristes Tropiques', 'Anthropologie structurale', 'Race et histoire', 'La Pensée sauvage'],
    concepts: ['Le structuralisme', 'La prohibition de l’inceste', 'La pensée sauvage', 'Le bricolage'],
    citations: [{ text: 'Le barbare, c’est d’abord l’homme qui croit à la barbarie.', source: 'Race et histoire' }],
  },
  {
    id: 'adorno', name: 'Theodor W. Adorno', dates: '1903 – 1969', period: 'xxe',
    works: ['Dialectique de la raison (avec Horkheimer)', 'Minima moralia', 'Théorie esthétique'],
    concepts: ['L’industrie culturelle', 'La raison instrumentale', 'La dialectique négative'],
    citations: [{ text: 'Écrire un poème après Auschwitz est barbare.', source: 'Critique de la culture et société (1949)' }],
  },
  {
    id: 'foucault', name: 'Michel Foucault', dates: '1926 – 1984', period: 'xxe',
    works: ['Histoire de la folie', 'Les Mots et les Choses', 'Surveiller et punir', 'Histoire de la sexualité'],
    concepts: ['L’épistémè', 'Le pouvoir disciplinaire', 'Le panoptique', 'Le biopouvoir'],
    citations: [{ text: 'L’homme est une invention dont l’archéologie de notre pensée montre aisément la date récente. Et peut-être la fin prochaine.', source: 'Les Mots et les Choses, conclusion' }],
  },
  {
    id: 'deleuze', name: 'Gilles Deleuze', dates: '1925 – 1995', period: 'xxe',
    works: ['Différence et répétition', 'Cinéma 1. L’Image-mouvement', 'Cinéma 2. L’Image-temps', 'Mille Plateaux (avec Guattari)', 'Qu’est-ce que la philosophie ? (avec Guattari)'],
    concepts: ['La création de concepts', 'L’image-mouvement et l’image-temps', 'L’image-cristal', 'Le rhizome', 'Le devenir'],
    citations: [{ text: 'La philosophie est l’art de former, d’inventer, de fabriquer des concepts.', source: 'Qu’est-ce que la philosophie ?, introduction' }],
  },
  {
    id: 'rawls', name: 'John Rawls', dates: '1921 – 2002', period: 'xxe',
    works: ['Théorie de la justice', 'Libéralisme politique'],
    concepts: ['La position originelle', 'Le voile d’ignorance', 'Le principe de différence', 'La justice comme équité'],
    citations: [{ text: 'La justice est la première vertu des institutions sociales, comme la vérité est celle des systèmes de pensée.', source: 'Théorie de la justice, § 1' }],
  },
  {
    id: 'bourdieu', name: 'Pierre Bourdieu', dates: '1930 – 2002', period: 'xxe',
    works: ['Les Héritiers (avec Passeron)', 'La Distinction', 'Le Sens pratique'],
    concepts: ['L’habitus', 'Le capital culturel', 'Le champ', 'La violence symbolique'],
    citations: [],
  },
  {
    id: 'bazin', name: 'André Bazin', dates: '1918 – 1958', period: 'xxe',
    works: ['Qu’est-ce que le cinéma ?', '« Ontologie de l’image photographique »', '« Montage interdit »'],
    concepts: ['Le réalisme ontologique', 'Le complexe de la momie', 'Le plan-séquence et la profondeur de champ'],
    citations: [{ text: 'Le cinéma apparaît comme l’achèvement dans le temps de l’objectivité photographique.', source: 'Ontologie de l’image photographique' }],
  },
  {
    id: 'barthes', name: 'Roland Barthes', dates: '1915 – 1980', period: 'xxe',
    works: ['Mythologies', 'La Chambre claire', 'Le Plaisir du texte'],
    concepts: ['Le studium et le punctum', 'Le « ça-a-été »', 'Le mythe comme langage'],
    citations: [{ text: 'Le nom du noème de la Photographie sera donc : « Ça-a-été ».', source: 'La Chambre claire, § 32' }],
  },
  {
    id: 'cavell', name: 'Stanley Cavell', dates: '1926 – 2018', period: 'xxe',
    works: ['La Projection du monde', 'À la recherche du bonheur', 'Les Voix de la raison'],
    concepts: ['La comédie du remariage', 'Le scepticisme', 'Le perfectionnisme moral'],
    citations: [],
  },
  {
    id: 'ranciere', name: 'Jacques Rancière', dates: 'né en 1940', period: 'xxe',
    works: ['Le Maître ignorant', 'Le Partage du sensible', 'La Fable cinématographique', 'Le Spectateur émancipé'],
    concepts: ['Le partage du sensible', 'Les régimes de l’art', 'L’égalité des intelligences'],
    citations: [],
  },
];

/** Tous les philosophes, classés par date de naissance. */
export const AUTHORS: Author[] = [...BASE_AUTHORS, ...AUTHORS_EXTRA].sort((a, b) => (BORN[a.id] ?? 0) - (BORN[b.id] ?? 0));

export const AUTHOR_MAP: Record<string, Author> = Object.fromEntries(AUTHORS.map((a) => [a.id, a]));
