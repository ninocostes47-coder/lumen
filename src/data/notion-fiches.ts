import type { NotionId } from '../game/types';

/**
 * FICHES DE NOTION — l'essentiel à avoir en tête pour une dissertation.
 * Chaque fiche se débloque après quelques bonnes réponses sur la notion.
 */

export interface Fiche {
  definition: string;
  distinctions: { terms: string; text: string }[];
  problematiques: string[];
  references: { author: string; work: string; idea: string }[];
}

export const FICHES: Record<NotionId, Fiche> = {
  art: {
    definition: 'Au sens large, tout savoir-faire réglé (technè) ; au sens moderne, l’activité humaine qui produit des œuvres destinées à être contemplées pour elles-mêmes.',
    distinctions: [
      { terms: 'Art / technique', text: 'La technique vise l’utile et se transmet par règles ; l’art vise le beau, et le génie ne peut donner la règle de ce qu’il produit.' },
      { terms: 'Beau / agréable', text: 'L’agréable plaît aux sens et reste privé ; le beau prétend plaire universellement, sans concept (Kant).' },
      { terms: 'Imitation / création', text: 'L’art copie-t-il le réel (mimèsis) ou fait-il voir ce qu’on ne voyait pas ?' },
    ],
    problematiques: [
      'L’art imite-t-il la nature, ou nous apprend-il à la voir ?',
      'Le jugement de goût peut-il prétendre à l’universalité ?',
      'L’art nous détourne-t-il du réel ou nous en rapproche-t-il ?',
    ],
    references: [
      { author: 'Platon', work: 'République, X', idea: 'L’imitation est une copie de copie, à trois degrés de la vérité.' },
      { author: 'Aristote', work: 'Poétique', idea: 'Imiter est naturel ; la tragédie produit la catharsis.' },
      { author: 'Kant', work: 'Critique de la faculté de juger', idea: 'Le beau plaît universellement sans concept ; le génie donne ses règles à l’art.' },
      { author: 'Hegel', work: 'Esthétique', idea: 'Le beau artistique, « né de l’esprit », est supérieur au beau naturel.' },
      { author: 'Benjamin', work: 'L’Œuvre d’art à l’époque de sa reproductibilité technique', idea: 'La reproduction technique fait dépérir l’aura.' },
    ],
  },
  bonheur: {
    definition: 'État de satisfaction complète et durable, qui concerne l’existence dans son ensemble et non un plaisir passager.',
    distinctions: [
      { terms: 'Bonheur / plaisir', text: 'Le plaisir est ponctuel et lié à un objet ; le bonheur vise la totalité et la durée.' },
      { terms: 'Bonheur / béatitude', text: 'Le bonheur relève de la vie terrestre ; la béatitude est un état parfait, souvent pensé comme divin.' },
      { terms: 'Eudémonisme / morale du devoir', text: 'Le bonheur est-il la fin de la morale (Aristote) ou faut-il seulement s’en rendre digne (Kant) ?' },
    ],
    problematiques: [
      'Le bonheur dépend-il de nous ?',
      'Faut-il renoncer à certains désirs pour être heureux ?',
      'Le bonheur est-il un idéal de l’imagination ?',
    ],
    references: [
      { author: 'Aristote', work: 'Éthique à Nicomaque', idea: 'Le bonheur (eudaimonia) est la fin suprême, atteinte par la vertu.' },
      { author: 'Épicure', work: 'Lettre à Ménécée', idea: 'Classer les désirs pour atteindre l’ataraxie.' },
      { author: 'Épictète', work: 'Manuel', idea: 'Distinguer ce qui dépend de nous de ce qui n’en dépend pas.' },
      { author: 'Pascal', work: 'Pensées', idea: 'Le divertissement nous empêche de penser à notre misère.' },
      { author: 'Kant', work: 'Fondements de la métaphysique des mœurs', idea: 'Le bonheur est un idéal de l’imagination, non de la raison.' },
    ],
  },
  conscience: {
    definition: 'Savoir qui accompagne nos pensées et nos actes ; au sens moral, capacité de juger le bien et le mal de ce qu’on fait.',
    distinctions: [
      { terms: 'Conscience psychologique / morale', text: 'Savoir ce que je fais, ou juger si ce que je fais est bien.' },
      { terms: 'Conscience immédiate / réfléchie', text: 'Être présent à ce que je vis, ou faire retour sur soi pour se prendre comme objet.' },
      { terms: 'Conscience / connaissance de soi', text: 'Avoir conscience de soi ne garantit pas de se connaître vraiment.' },
    ],
    problematiques: [
      'La conscience est-elle transparente à elle-même ?',
      'Peut-on se connaître soi-même ?',
      'La conscience fait-elle la dignité de l’homme ?',
    ],
    references: [
      { author: 'Descartes', work: 'Méditations métaphysiques, II', idea: 'Le cogito : l’esprit est plus aisé à connaître que le corps.' },
      { author: 'Locke', work: 'Essai sur l’entendement humain, II, 27', idea: 'L’identité personnelle repose sur la conscience et la mémoire.' },
      { author: 'Hume', work: 'Traité de la nature humaine', idea: 'Le moi n’est qu’un faisceau de perceptions.' },
      { author: 'Husserl', work: 'Méditations cartésiennes', idea: 'Toute conscience est conscience de quelque chose.' },
      { author: 'Freud', work: 'Une difficulté de la psychanalyse', idea: 'Le moi n’est pas maître dans sa propre maison.' },
    ],
  },
  devoir: {
    definition: 'Obligation morale qui s’impose à la volonté, indépendamment de nos inclinations et de nos intérêts.',
    distinctions: [
      { terms: 'Par devoir / conformément au devoir', text: 'Seule l’action faite par respect pour la loi a une valeur morale (Kant).' },
      { terms: 'Obligation / contrainte', text: 'La contrainte s’impose de l’extérieur par la force ; l’obligation suppose un sujet libre qui la reconnaît.' },
      { terms: 'Conviction / responsabilité', text: 'Agir selon ses principes, ou répondre des conséquences de ses actes (Weber).' },
    ],
    problematiques: [
      'Le devoir s’oppose-t-il à la liberté ?',
      'Peut-on faire son devoir sans le vouloir ?',
      'Faut-il juger une action à ses intentions ou à ses conséquences ?',
    ],
    references: [
      { author: 'Kant', work: 'Fondements de la métaphysique des mœurs', idea: 'L’impératif catégorique ; l’autonomie de la volonté.' },
      { author: 'Rousseau', work: 'Du contrat social, I, 8', idea: 'L’obéissance à la loi qu’on s’est prescrite est liberté.' },
      { author: 'Mill', work: 'L’Utilitarisme', idea: 'Juger les actions au plus grand bonheur qu’elles produisent.' },
      { author: 'Weber', work: 'Le Savant et le politique', idea: 'Éthique de conviction et éthique de responsabilité.' },
      { author: 'Levinas', work: 'Totalité et Infini', idea: 'Le visage d’autrui m’oblige : « tu ne tueras point ».' },
    ],
  },
  etat: {
    definition: 'Institution qui exerce l’autorité politique souveraine sur une population et un territoire, et détient le monopole de la contrainte légitime.',
    distinctions: [
      { terms: 'État / société', text: 'La société est l’ensemble des relations entre les hommes ; l’État est le pouvoir qui l’organise.' },
      { terms: 'Pouvoir / autorité', text: 'Le pouvoir peut s’imposer par la force ; l’autorité est reconnue comme légitime.' },
      { terms: 'Légalité / légitimité', text: 'Ce qui est conforme aux lois n’est pas forcément juste ou fondé en droit.' },
    ],
    problematiques: [
      'L’État est-il l’ennemi de la liberté ?',
      'Pourquoi obéir à l’État ?',
      'L’État a-t-il pour fin le bonheur des citoyens ?',
    ],
    references: [
      { author: 'Aristote', work: 'Politique, I', idea: 'L’homme est par nature un animal politique.' },
      { author: 'Hobbes', work: 'Léviathan', idea: 'Le contrat pour sortir de la guerre de tous contre tous.' },
      { author: 'Rousseau', work: 'Du contrat social', idea: 'La volonté générale fonde la légitimité.' },
      { author: 'Marx', work: 'Manifeste du parti communiste', idea: 'L’État comme instrument de domination d’une classe.' },
      { author: 'Weber', work: 'Le Savant et le politique', idea: 'Le monopole de la violence physique légitime.' },
    ],
  },
  inconscient: {
    definition: 'Au sens freudien, l’ensemble des représentations et des désirs refoulés qui agissent sur nous sans que nous le sachions.',
    distinctions: [
      { terms: 'Inconscient / non-conscient', text: 'Beaucoup de choses échappent à la conscience (automatismes) sans être refoulées.' },
      { terms: 'Manifeste / latent', text: 'Le contenu apparent d’un rêve ou d’un symptôme cache un sens caché.' },
      { terms: 'Déterminisme / responsabilité', text: 'Si l’inconscient nous gouverne, sommes-nous encore responsables ?' },
    ],
    problematiques: [
      'L’hypothèse de l’inconscient supprime-t-elle la liberté ?',
      'Peut-on connaître son inconscient ?',
      'L’inconscient est-il une excuse ?',
    ],
    references: [
      { author: 'Leibniz', work: 'Nouveaux essais', idea: 'Les « petites perceptions » dont nous n’avons pas conscience.' },
      { author: 'Freud', work: 'L’Interprétation du rêve', idea: 'Le rêve, voie royale vers l’inconscient ; le refoulement.' },
      { author: 'Freud', work: 'Le Moi et le Ça', idea: 'Le ça, le moi, le surmoi.' },
      { author: 'Sartre', work: 'L’Être et le Néant', idea: 'L’inconscient comme forme de mauvaise foi.' },
      { author: 'Lacan', work: 'Écrits', idea: 'L’inconscient est structuré comme un langage.' },
    ],
  },
  justice: {
    definition: 'Vertu qui consiste à rendre à chacun ce qui lui est dû ; idéal auquel le droit et les institutions doivent se conformer.',
    distinctions: [
      { terms: 'Juste / légal', text: 'Une loi peut être injuste : le droit positif ne coïncide pas avec la justice.' },
      { terms: 'Égalité / équité', text: 'Traiter tous de la même façon, ou adapter la règle aux cas particuliers.' },
      { terms: 'Commutative / distributive', text: 'Égalité arithmétique dans les échanges, ou égalité proportionnelle selon le mérite (Aristote).' },
    ],
    problematiques: [
      'La justice n’est-elle que l’intérêt du plus fort ?',
      'Une loi injuste est-elle encore une loi ?',
      'La justice exige-t-elle l’égalité ?',
    ],
    references: [
      { author: 'Platon', work: 'République, I – II', idea: 'Thrasymaque, l’anneau de Gygès, la justice comme harmonie de l’âme.' },
      { author: 'Aristote', work: 'Éthique à Nicomaque, V', idea: 'Justice commutative, distributive, et équité.' },
      { author: 'Pascal', work: 'Pensées', idea: 'Ne pouvant faire que ce qui est juste fût fort, on a fait que ce qui est fort fût juste.' },
      { author: 'Rawls', work: 'Théorie de la justice', idea: 'Le voile d’ignorance et le principe de différence.' },
      { author: 'Nozick', work: 'Anarchie, État et utopie', idea: 'Une justice fondée sur les droits et les transferts légitimes.' },
    ],
  },
  langage: {
    definition: 'Faculté d’exprimer et de communiquer la pensée au moyen de signes ; une langue en est une réalisation particulière.',
    distinctions: [
      { terms: 'Langage / langue / parole', text: 'La faculté, le système de signes d’une communauté, et son usage individuel (Saussure).' },
      { terms: 'Signe / signal', text: 'Le signal déclenche une réaction ; le signe renvoie à un sens et peut être combiné librement.' },
      { terms: 'Dire / faire', text: 'Certains énoncés décrivent, d’autres accomplissent ce qu’ils disent (Austin).' },
    ],
    problematiques: [
      'Le langage trahit-il la pensée ?',
      'Les animaux ont-ils un langage ?',
      'Parler, est-ce agir ?',
    ],
    references: [
      { author: 'Aristote', work: 'Politique, I', idea: 'Le logos permet de discuter du juste et de l’injuste.' },
      { author: 'Descartes', work: 'Discours de la méthode, V', idea: 'Seul l’homme use de la parole à propos, signe de la pensée.' },
      { author: 'Hegel', work: 'Encyclopédie, § 462', idea: 'C’est dans les mots que nous pensons ; l’ineffable n’est que la pensée obscure.' },
      { author: 'Bergson', work: 'Essai sur les données immédiates de la conscience', idea: 'Les mots généraux manquent la singularité de nos états.' },
      { author: 'Wittgenstein', work: 'Recherches philosophiques', idea: 'Le sens d’un mot est son usage dans un jeu de langage.' },
    ],
  },
  liberte: {
    definition: 'Pouvoir d’agir ou de se déterminer par soi-même, sans contrainte extérieure ni intérieure.',
    distinctions: [
      { terms: 'Liberté / libre arbitre', text: 'Le libre arbitre est le pouvoir de choisir sans être déterminé ; il est contesté par Spinoza.' },
      { terms: 'Indépendance / autonomie', text: 'Ne dépendre de personne, ou se donner à soi-même sa loi.' },
      { terms: 'Liberté négative / positive', text: 'Absence d’obstacles, ou maîtrise de soi et participation au pouvoir (Berlin).' },
    ],
    problematiques: [
      'Être libre, est-ce faire ce que l’on veut ?',
      'La liberté est-elle une illusion ?',
      'Les lois limitent-elles notre liberté ?',
    ],
    references: [
      { author: 'Épictète', work: 'Manuel', idea: 'La liberté intérieure : ce qui dépend de nous.' },
      { author: 'Descartes', work: 'Méditations, IV', idea: 'La volonté est infinie ; la liberté d’indifférence en est le plus bas degré.' },
      { author: 'Spinoza', work: 'Éthique', idea: 'Les hommes se croient libres parce qu’ils ignorent les causes qui les déterminent.' },
      { author: 'Rousseau', work: 'Du contrat social', idea: 'L’obéissance à la loi qu’on s’est prescrite est liberté.' },
      { author: 'Sartre', work: 'L’existentialisme est un humanisme', idea: 'L’homme est condamné à être libre.' },
    ],
  },
  nature: {
    definition: 'Ensemble de ce qui existe sans intervention humaine ; ou essence d’une chose, ce qu’elle est par elle-même.',
    distinctions: [
      { terms: 'Nature / culture', text: 'Ce qui est inné et universel, ou ce qui est acquis et varie selon les sociétés.' },
      { terms: 'Naturel / artificiel', text: 'Ce qui a en soi le principe de son mouvement, ou ce qui est fabriqué (Aristote).' },
      { terms: 'Nature / essence', text: 'La nature comme monde physique, ou comme ce qui définit un être (la nature humaine).' },
    ],
    problematiques: [
      'Y a-t-il une nature humaine ?',
      'Devons-nous nous rendre maîtres de la nature ?',
      'La culture dénature-t-elle l’homme ?',
    ],
    references: [
      { author: 'Aristote', work: 'Physique, II', idea: 'La nature est principe de mouvement ; « la nature ne fait rien en vain ».' },
      { author: 'Descartes', work: 'Discours de la méthode, VI', idea: 'Nous rendre comme maîtres et possesseurs de la nature.' },
      { author: 'Rousseau', work: 'Discours sur l’origine de l’inégalité', idea: 'L’état de nature et la perfectibilité.' },
      { author: 'Lévi-Strauss', work: 'Les Structures élémentaires de la parenté', idea: 'La prohibition de l’inceste, passage de la nature à la culture.' },
      { author: 'Jonas', work: 'Le Principe responsabilité', idea: 'Une responsabilité nouvelle envers la nature et les générations futures.' },
    ],
  },
  raison: {
    definition: 'Faculté de penser selon des principes, de juger, de démontrer et de distinguer le vrai du faux et le bien du mal.',
    distinctions: [
      { terms: 'Raison / entendement', text: 'Chez Kant, l’entendement connaît dans les limites de l’expérience ; la raison cherche l’inconditionné.' },
      { terms: 'Rationalisme / empirisme', text: 'La connaissance vient-elle de principes innés ou de l’expérience ?' },
      { terms: 'Raison / foi', text: 'Démontrer, ou croire ce qui dépasse la démonstration.' },
    ],
    problematiques: [
      'La raison peut-elle tout connaître ?',
      'Faut-il opposer la raison et les passions ?',
      'La raison a-t-elle besoin de l’expérience ?',
    ],
    references: [
      { author: 'Descartes', work: 'Discours de la méthode, I', idea: 'Le bon sens est la chose du monde la mieux partagée.' },
      { author: 'Pascal', work: 'Pensées', idea: 'Le cœur a ses raisons que la raison ne connaît point.' },
      { author: 'Hume', work: 'Traité de la nature humaine', idea: 'La raison est l’esclave des passions.' },
      { author: 'Kant', work: 'Critique de la raison pure', idea: 'Les antinomies : la raison excède ses limites.' },
      { author: 'Hegel', work: 'Leçons sur la philosophie de l’histoire', idea: 'La ruse de la raison.' },
    ],
  },
  religion: {
    definition: 'Ensemble de croyances et de pratiques relatives au sacré, qui relient les fidèles entre eux et à une réalité transcendante.',
    distinctions: [
      { terms: 'Croire / savoir', text: 'La croyance admet sans preuve suffisante ; le savoir est justifié.' },
      { terms: 'Sacré / profane', text: 'Ce qui est séparé et interdit, ou ce qui relève de l’usage ordinaire (Durkheim).' },
      { terms: 'Foi / superstition', text: 'Engagement personnel envers le divin, ou croyance irrationnelle en des forces occultes.' },
    ],
    problematiques: [
      'La religion n’est-elle qu’une illusion ?',
      'Peut-on démontrer l’existence de Dieu ?',
      'La religion relie-t-elle ou divise-t-elle les hommes ?',
    ],
    references: [
      { author: 'Anselme', work: 'Proslogion', idea: 'L’argument ontologique.' },
      { author: 'Pascal', work: 'Pensées', idea: 'Le pari ; le Dieu d’Abraham contre le Dieu des philosophes.' },
      { author: 'Kant', work: 'La Religion dans les limites de la simple raison', idea: 'La religion ramenée à la morale.' },
      { author: 'Marx', work: 'Critique de la philosophie du droit de Hegel', idea: 'La religion, opium du peuple.' },
      { author: 'Durkheim', work: 'Les Formes élémentaires de la vie religieuse', idea: 'Le sacré et la fonction sociale de la religion.' },
    ],
  },
  science: {
    definition: 'Connaissance rationnelle, méthodique et vérifiable, qui vise à établir des lois et à expliquer les phénomènes.',
    distinctions: [
      { terms: 'Science / opinion', text: 'L’opinion affirme sans fonder ; la science se construit contre elle (Bachelard).' },
      { terms: 'Vérifier / réfuter', text: 'Aucune expérience ne prouve une loi universelle, une seule peut la réfuter (Popper).' },
      { terms: 'Expliquer / comprendre', text: 'Rendre raison par des causes, ou saisir le sens d’une action humaine (Dilthey).' },
    ],
    problematiques: [
      'La science peut-elle tout expliquer ?',
      'La science nous fait-elle connaître le réel tel qu’il est ?',
      'Qu’est-ce qui distingue une théorie scientifique d’une autre ?',
    ],
    references: [
      { author: 'Bacon', work: 'Novum Organum', idea: 'Les idoles de l’esprit ; la méthode expérimentale.' },
      { author: 'Hume', work: 'Enquête sur l’entendement humain', idea: 'Le problème de l’induction.' },
      { author: 'Bachelard', work: 'La Formation de l’esprit scientifique', idea: 'L’obstacle épistémologique ; « tout est construit ».' },
      { author: 'Popper', work: 'La Logique de la découverte scientifique', idea: 'La réfutabilité comme critère de scientificité.' },
      { author: 'Kuhn', work: 'La Structure des révolutions scientifiques', idea: 'Science normale, paradigmes et révolutions.' },
    ],
  },
  technique: {
    definition: 'Ensemble des procédés et des outils par lesquels l’homme transforme la nature pour satisfaire ses besoins.',
    distinctions: [
      { terms: 'Outil / machine', text: 'L’outil prolonge le geste humain ; la machine fonctionne de façon autonome.' },
      { terms: 'Technique / science', text: 'Savoir-faire pratique, ou connaissance théorique ; la technique moderne applique la science.' },
      { terms: 'Moyen / fin', text: 'La technique est-elle un simple moyen neutre, ou impose-t-elle ses propres fins ?' },
    ],
    problematiques: [
      'La technique libère-t-elle l’homme ?',
      'La technique n’est-elle qu’un moyen ?',
      'Tout ce qui est techniquement possible est-il souhaitable ?',
    ],
    references: [
      { author: 'Platon', work: 'Protagoras', idea: 'Le mythe de Prométhée : l’homme démuni, sauvé par la technique.' },
      { author: 'Descartes', work: 'Discours de la méthode, VI', idea: 'Une philosophie pratique pour se rendre maîtres de la nature.' },
      { author: 'Bergson', work: 'L’Évolution créatrice', idea: 'Homo faber : l’intelligence fabrique des outils à faire des outils.' },
      { author: 'Heidegger', work: 'La Question de la technique', idea: 'Le Gestell : la nature sommée de livrer son énergie.' },
      { author: 'Jonas', work: 'Le Principe responsabilité', idea: 'L’heuristique de la peur face aux techniques irréversibles.' },
    ],
  },
  temps: {
    definition: 'Milieu dans lequel se succèdent les événements, ou dimension vécue de l’existence, faite de passé, de présent et d’avenir.',
    distinctions: [
      { terms: 'Temps objectif / vécu', text: 'Le temps mesuré des horloges, ou la durée qualitative de la conscience (Bergson).' },
      { terms: 'Instant / durée', text: 'Un point sans épaisseur, ou une continuité qui dure.' },
      { terms: 'Temps / éternité', text: 'Ce qui passe, ou ce qui échappe à toute succession.' },
    ],
    problematiques: [
      'Le temps est-il notre ennemi ?',
      'Peut-on vivre dans le présent ?',
      'Le temps n’existe-t-il que pour une conscience ?',
    ],
    references: [
      { author: 'Aristote', work: 'Physique, IV', idea: 'Le temps est le nombre du mouvement selon l’avant et l’après.' },
      { author: 'Augustin', work: 'Confessions, XI', idea: 'Le temps comme distension de l’âme.' },
      { author: 'Pascal', work: 'Pensées', idea: 'Nous ne vivons jamais, nous espérons de vivre.' },
      { author: 'Kant', work: 'Critique de la raison pure', idea: 'Le temps, forme a priori de la sensibilité.' },
      { author: 'Bergson', work: 'Essai sur les données immédiates de la conscience', idea: 'La durée opposée au temps spatialisé.' },
    ],
  },
  travail: {
    definition: 'Activité par laquelle l’homme transforme la nature pour produire ce qui est nécessaire à son existence, et se transforme lui-même.',
    distinctions: [
      { terms: 'Travail / œuvre / action', text: 'Répondre aux besoins vitaux, fabriquer un monde durable, agir avec les autres (Arendt).' },
      { terms: 'Travail / emploi', text: 'L’activité productive, ou sa forme sociale salariée.' },
      { terms: 'Travail / loisir', text: 'L’activité contrainte, ou le temps libre (skholè) consacré à soi.' },
    ],
    problematiques: [
      'Le travail libère-t-il l’homme ?',
      'Travailler, est-ce seulement gagner sa vie ?',
      'Le travail nous rend-il humains ?',
    ],
    references: [
      { author: 'Locke', work: 'Second traité du gouvernement civil, V', idea: 'Le travail fonde la propriété.' },
      { author: 'Hegel', work: 'Phénoménologie de l’esprit', idea: 'Le maître et l’esclave : l’esclave se libère par le travail.' },
      { author: 'Marx', work: 'Manuscrits de 1844 ; Le Capital', idea: 'Le travail aliéné ; l’architecte et l’abeille.' },
      { author: 'Weber', work: 'L’Éthique protestante et l’esprit du capitalisme', idea: 'Le travail comme vocation.' },
      { author: 'Arendt', work: 'Condition de l’homme moderne', idea: 'Travail, œuvre et action ; l’animal laborans.' },
    ],
  },
  verite: {
    definition: 'Qualité d’un énoncé qui dit ce qui est ; accord de la pensée avec la réalité.',
    distinctions: [
      { terms: 'Vérité / réalité', text: 'Le réel est ; seul un énoncé ou un jugement peut être vrai ou faux.' },
      { terms: 'Vérité / certitude', text: 'La certitude est un état subjectif ; on peut être certain et se tromper.' },
      { terms: 'Correspondance / cohérence', text: 'Accord avec les choses, ou accord des énoncés entre eux.' },
    ],
    problematiques: [
      'La vérité est-elle relative ?',
      'Peut-on renoncer à la vérité ?',
      'L’expérience suffit-elle à établir la vérité ?',
    ],
    references: [
      { author: 'Protagoras', work: 'cité dans le Théétète de Platon', idea: 'L’homme est la mesure de toutes choses.' },
      { author: 'Platon', work: 'République, VII', idea: 'L’allégorie de la caverne.' },
      { author: 'Descartes', work: 'Discours de la méthode, II', idea: 'L’évidence comme critère du vrai.' },
      { author: 'Nietzsche', work: 'Vérité et mensonge au sens extra-moral', idea: 'Les vérités sont des illusions dont on a oublié qu’elles le sont.' },
      { author: 'Popper', work: 'Conjectures et réfutations', idea: 'La vérité comme idée régulatrice, jamais possédée définitivement.' },
    ],
  },
};

/** Nombre de bonnes réponses sur la notion nécessaires pour débloquer la fiche. */
export const FICHE_UNLOCK = 3;
