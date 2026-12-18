import type { A11yText } from '../accessibility.i18n';

export const text: A11yText = {
  declCommitment:
    "Pomodoro Accessibilité s'engage à rendre son application accessible, conformément à l'article 47 de la loi n° 2005-102 du 11 février 2005.",
  declVoluntary:
    "Cette application n'entre pas dans le champ de l'obligation légale, qui vise les organismes publics et les entreprises de plus de 250 millions d'euros de chiffre d'affaires. La déclaration est publiée volontairement, dans le format prévu par le décret n° 2019-768 du 24 juillet 2019.",
  conformityTitle: 'État de conformité',
  conformityText:
    'Pomodoro Accessibilité est <strong>partiellement conforme</strong> au RGAA 4.1, en raison des non-conformités listées ci-dessous.',
  testsTitle: 'Résultats des tests',
  testsText:
    "Aucun audit de conformité n'a été mené par un tiers : il s'agit d'une auto-évaluation. Aucun taux de conformité n'est donc annoncé - un pourcentage sans audit serait trompeur. Des contrôles automatisés sont rejoués à chaque modification du code.",
  nonComplianceTitle: 'Non-conformités',
  derogationsTitle: 'Dérogations pour charge disproportionnée',
  derogationsText: 'Aucune.',
  notSubjectTitle: "Contenus non soumis à l'obligation d'accessibilité",
  notSubjectText: 'Aucun.',
  establishedTitle: 'Établissement de cette déclaration',
  declTech:
    "HTML, CSS, JavaScript (Angular), SVG et ARIA. La version Android affiche l'application dans une vue web (Capacitor).",
  declPages:
    "Le minuteur, le panneau de réglages (Modes, Stats, Réglages), l'éditeur de routine, le tutoriel d'accueil et cette page.",
  remedyItems: [
    'écrire un message au Défenseur des droits ;',
    'contacter le délégué du Défenseur des droits près de chez vous ;',
    'envoyer un courrier par la poste, gratuitement, sans affranchir : Défenseur des droits, Libre réponse 71120, 75342 Paris CEDEX 07.',
  ],
  pageTitle: 'Accessibilité – Pomodoro Accessibilité',
  back: 'Retour au minuteur',
  skip: 'Aller au contenu',
  h1: 'Accessibilité',
  heroTitle: "L'accessibilité n'est pas optionnelle",
  heroText:
    "Pomodoro Accessibilité est conçu pour fonctionner avec <strong>vous</strong>, quelle que soit votre façon d'interagir avec l'écran.",
  modesTitle: 'Comment Pomodoro fonctionne pour vous',
  kbdTitle: 'Clavier seul',
  kbdIntro: 'Naviguez complètement sans souris.',
  kbdTab: 'entre les éléments',
  kbdArrowLeft: 'Flèche gauche',
  kbdArrowRight: 'Flèche droite',
  kbdArrows: "changer d'onglet",
  kbdPages: 'ajuster le cadran',
  kbdEsc: 'fermer les modales',
  kbdFocus: 'Focus toujours visible',
  srTitle: "Lecteur d'écran",
  srIntro: 'NVDA, JAWS, VoiceOver, TalkBack : tout fonctionne.',
  srItems: [
    'Annonces vocales en temps réel',
    'Labels et descriptions complets',
    'Arborescence HTML sémantique',
    'Régions ARIA pour les mises à jour',
    'Métadonnées accessibles',
    'Temps restant dit à voix haute, en option',
  ],
  visualTitle: 'Visuel et contraste',
  visualIntro: 'Lisible pour tous, quelle que soit la vue.',
  visualItems: [
    'Contrastes 4.5:1 minimum (WCAG AA)',
    'Mode sombre intégré',
    'Pas de dépendance à la couleur seule',
    'Police OpenDyslexic optionnelle',
    'Texte bien espacé et dimensionné',
    'Alerte visuelle réglable : aucune, douce ou forte',
  ],
  structureTitle: 'Structure claire',
  structureIntro: 'Tout est organisé de façon logique.',
  structureItems: [
    'HTML sémantique (titres, sections, main)',
    'Hiérarchie de titres h1, h2, h3',
    'Landmarks explicites',
    'Navigation prévisible',
    '8 langues (FR, EN, ES, DE, IT, PT, AR, JA)',
  ],
  comfortTitle: 'Confort neurodivergent',
  comfortIntro: 'Calme, prévisible, sans surcharge.',
  comfortItems: [
    'prefers-reduced-motion respecté',
    'Interface sobre, adaptée au TDAH',
    "Pas de clignotement rapide ni d'animation forcée",
    'Pauses intégrées (le Pomodoro donne la structure)',
    'Retours visuels clairs',
    'Routines en pictogrammes : ce qui vient après est montré, pas seulement le temps',
  ],
  profilesTitle: 'Pomodoro fonctionne pour',
  profiles: [
    { title: 'Utilisateurs non-voyants', text: "Lecteur d'écran complet" },
    {
      title: 'Utilisateurs avec un handicap moteur',
      text: 'Navigation clavier totale, boutons − / + pour régler sans glisser',
    },
    { title: 'Malvoyants', text: 'Contraste élevé, zoom supporté' },
    {
      title: 'Sourds et malentendants',
      text: 'Sons optionnels, retours visuels',
    },
    { title: 'TDAH et autisme', text: 'Structure, clarté, pas de surcharge' },
    { title: 'Dyslexie', text: 'OpenDyslexic, espacement, aide à la lecture' },
    {
      title: 'Personnes qui ne lisent pas',
      text: "Chaque étape d'une routine porte un pictogramme, avant son nom",
    },
  ],
  neuroTitle: 'La neurodiversité, de quoi parle-t-on ?',
  neuroIntro:
    "Les cerveaux ne fonctionnent pas tous de la même façon, et ces différences sont des variations humaines naturelles. C'est le principe de la <strong>neurodiversité</strong> : une approche sociale, pas seulement médicale, qui demande d'adapter l'environnement plutôt que de « corriger » la personne.",
  neurodivergent: {
    title: 'Neurodivergent',
    text: "Personne dont le fonctionnement neurologique s'écarte des normes sociales dominantes.",
  },
  neurotypical: {
    title: 'Neurotypique',
    text: 'Personne dont le fonctionnement correspond à ces normes.',
  },
  neuroProfilesTitle: 'Quelques profils neurodivergents',
  neuroProfiles: [
    {
      title: 'TDAH',
      text: "Difficultés d'attention, impulsivité, parfois hyperactivité. Organiser son temps et enchaîner des tâches demande plus d'effort.",
    },
    {
      title: 'Autisme (TSA)',
      text: 'Façon différente de communiquer et de percevoir les stimulations : bruit, lumière, changements imprévus.',
    },
    {
      title: 'Troubles DYS',
      text: 'Dyslexie, dyscalculie, dyspraxie… Des difficultés durables et ciblées sur la lecture, le calcul ou la coordination.',
    },
    {
      title: 'Trouble du développement intellectuel',
      text: "Rythme d'apprentissage différent, qui gagne à des consignes claires et simples.",
    },
    {
      title: 'Syndrome de Gilles de la Tourette',
      text: "Tics moteurs ou vocaux involontaires, qui s'aggravent sous la pression.",
    },
  ],
  strengthsTitle: 'Des points forts, pas seulement des difficultés',
  strengthsText:
    "L'article cite la créativité, la pensée systémique et arborescente, la persévérance et l'honnêteté. Ces différences peuvent nourrir l'innovation et la performance, à condition que l'outil ne soit pas un obstacle de plus.",
  actionsTitle: 'Ce que Pomodoro Accessibilité en fait',
  actions: [
    "Des sessions courtes suivies de pauses, pour tenir l'attention sans s'épuiser.",
    'Une interface sobre, sans clignotement ni animation imposée.',
    'Des sons optionnels, pour éviter la surcharge sensorielle.',
    'La police OpenDyslexic et un texte bien espacé.',
    "Des retours clairs à chaque action, pour ne jamais deviner ce qui s'est passé.",
  ],
  workTitle: 'Aussi dans le monde professionnel',
  workText:
    'La neurodiversité concerne aussi les équipes. Un minuteur visuel est un aménagement simple et discret, utile à tout le monde sans exposer personne.',
  workItems: [
    'Sessions de concentration en blocs Pomodoro, avec des pauses.',
    'Trois paliers avant la fin, calculés sur la durée choisie, pour conclure et changer de sujet sans coupure brutale.',
    'Durée visible pendant les réunions et les entretiens.',
    'Notifications discrètes, sons désactivables en open space ou en télétravail.',
  ],
  newTab: ' (nouvel onglet)',
  criteriaTitle: 'Standards visés',
  criteriaStatement:
    '<strong>Pomodoro Accessibilité vise</strong> <mark>RGAA 4.1</mark> (France) et <mark>WCAG 2.1 AA</mark> (International). <strong>Statut : partiellement conforme.</strong>',
  criteriaNote:
    "Évaluation faite avec l'outil automatique axe-core et une revue du code, sans audit manuel complet ni test avec lecteur d'écran. 11 thèmes RGAA s'appliquent à cette application.",
  badgesLabel: 'Thèmes RGAA pris en compte',
  badges: [
    'Images',
    'Couleurs',
    'Multimédia',
    'Tableaux',
    'Liens et boutons',
    'Scripts et clavier',
    'Éléments obligatoires',
    'Structuration',
    'Formulaires',
    'Navigation',
    'Consultation',
  ],
  stackLabel: 'Construit avec',
  stack: [
    'Angular 22',
    'TypeScript 6',
    'RxJS 7',
    'Tailwind CSS 4',
    'Capacitor 8',
    'Java (widget Android)',
  ],
  declarationTitle: "Déclaration d'accessibilité",
  declarationIntro:
    "Cette déclaration d'accessibilité s'applique à l'application Pomodoro Accessibilité, dans ses versions web et Android.",
  declLabels: {
    date: 'Établie le',
    tech: 'Technologies utilisées',
    env: 'Environnement de test',
    tools: "Outils d'évaluation",
    pages: 'Pages évaluées',
  },
  declEnv:
    "Chromium sur macOS. Aucune technologie d'assistance n'a été utilisée : le parcours au lecteur d'écran n'est pas vérifié.",
  declTools:
    'axe-core 4.13 et mesure des contrastes sur le rendu, rejoués automatiquement à chaque modification, et revue du code.',
  nonAccessibleTitle: 'Contenus non accessibles',
  nonAccessibleItems: [
    "Le cadran est un curseur dont l'activation démarre aussi le minuteur, ce qui s'écarte du comportement attendu pour ce type de composant. Son nom et sa description l'annoncent (critères 7.1 et 7.3).",
    "Le parcours complet au lecteur d'écran n'a pas été vérifié manuellement (critère 7.1).",
  ],
  contactTitle: 'Contact',
  contactText:
    'Si vous ne parvenez pas à accéder à un contenu, signalez-le pour être orienté vers une solution accessible :',
  contactLink: 'ouvrir un ticket sur GitHub',
  remedyTitle: 'Voies de recours',
  remedyText:
    "Si vous constatez un défaut d'accessibilité qui vous empêche d'accéder à un contenu ou à une fonctionnalité, que vous nous le signalez et que vous ne parvenez pas à obtenir de réponse, vous êtes en droit de faire parvenir vos doléances ou une demande de saisine au Défenseur des droits. Plusieurs moyens sont à votre disposition :",
  footerText:
    "L'accessibilité est intégrée dans <strong>chaque ligne de code</strong> de Pomodoro Accessibilité.",
  officialRef: 'Référentiel officiel du RGAA 4.1 :',
};
