import type { A11yText } from '../accessibility.i18n';

export const text: A11yText = {
  declCommitment:
    'Pomodoro Accessibility undertakes to make its application accessible, in accordance with article 47 of French law no. 2005-102 of 11 February 2005.',
  declVoluntary:
    'This application falls outside the legal obligation, which covers public bodies and companies with a turnover above 250 million euros. The statement is published voluntarily, in the form set out by French decree no. 2019-768 of 24 July 2019.',
  conformityTitle: 'Compliance status',
  conformityText:
    'Pomodoro Accessibility is <strong>partially compliant</strong> with RGAA 4.1, because of the non-compliances listed below.',
  testsTitle: 'Test results',
  testsText:
    'No third-party compliance audit has been carried out: this is a self-assessment. No compliance rate is therefore given - a percentage without an audit would be misleading. Automated checks are replayed on every change to the code.',
  nonComplianceTitle: 'Non-compliances',
  derogationsTitle: 'Derogations for disproportionate burden',
  derogationsText: 'None.',
  notSubjectTitle: 'Content outside the scope of the accessibility obligation',
  notSubjectText: 'None.',
  establishedTitle: 'How this statement was drawn up',
  declTech:
    'HTML, CSS, JavaScript (Angular), SVG and ARIA. The Android version shows the application in a web view (Capacitor).',
  declPages:
    'The timer, the settings panel (Modes, Stats, Settings), the routine editor, the welcome tutorial and this page.',
  remedyItems: [
    'write a message to the Défenseur des droits;',
    'contact the Défenseur des droits delegate for your area;',
    'send a letter by post, free of charge, with no stamp: Défenseur des droits, Libre réponse 71120, 75342 Paris CEDEX 07.',
  ],
  pageTitle: 'Accessibility – Pomodoro Accessibility',
  back: 'Back to the timer',
  skip: 'Skip to content',
  h1: 'Accessibility',
  heroTitle: 'Accessibility is not optional',
  heroText:
    'Pomodoro Accessibility is designed to work with <strong>you</strong>, however you interact with the screen.',
  modesTitle: 'How Pomodoro works for you',
  kbdTitle: 'Keyboard only',
  kbdIntro: 'Navigate completely without a mouse.',
  kbdTab: 'between elements',
  kbdArrowLeft: 'Left arrow',
  kbdArrowRight: 'Right arrow',
  kbdArrows: 'switch tabs',
  kbdPages: 'adjust the dial',
  kbdEsc: 'close dialogs',
  kbdFocus: 'Focus always visible',
  srTitle: 'Screen reader',
  srIntro: 'NVDA, JAWS, VoiceOver, TalkBack: everything works.',
  srItems: [
    'Real-time voice announcements',
    'Complete labels and descriptions',
    'Semantic HTML structure',
    'ARIA regions for updates',
    'Accessible metadata',
    'Optional spoken time remaining',
  ],
  visualTitle: 'Visual and contrast',
  visualIntro: 'Readable for everyone, whatever their vision.',
  visualItems: [
    'Contrast of at least 4.5:1 (WCAG AA)',
    'Built-in dark mode',
    'Never relies on color alone',
    'Optional OpenDyslexic font',
    'Well-spaced, well-sized text',
    'Adjustable visual alert: none, soft or strong',
  ],
  structureTitle: 'Clear structure',
  structureIntro: 'Everything is organized logically.',
  structureItems: [
    'Semantic HTML (headings, sections, main)',
    'Heading hierarchy h1, h2, h3',
    'Explicit landmarks',
    'Predictable navigation',
    '8 languages (FR, EN, ES, DE, IT, PT, AR, JA)',
  ],
  comfortTitle: 'Neurodivergent comfort',
  comfortIntro: 'Calm, predictable, no overload.',
  comfortItems: [
    'prefers-reduced-motion respected',
    'Sober interface, suited to ADHD',
    'No rapid flashing and no forced animation',
    'Built-in breaks (Pomodoro provides the structure)',
    'Clear visual feedback',
    'Picture routines: what comes next is shown, not just the time',
  ],
  profilesTitle: 'Pomodoro works for',
  profiles: [
    { title: 'Blind users', text: 'Full screen reader support' },
    {
      title: 'Users with a motor disability',
      text: 'Complete keyboard navigation, − / + buttons to set the time without dragging',
    },
    { title: 'Low-vision users', text: 'High contrast, zoom supported' },
    {
      title: 'Deaf and hard-of-hearing users',
      text: 'Optional sounds, visual feedback',
    },
    { title: 'ADHD and autism', text: 'Structure, clarity, no overload' },
    { title: 'Dyslexia', text: 'OpenDyslexic, spacing, reading aid' },
    {
      title: 'People who do not read',
      text: 'Every routine step carries a picture, before its name',
    },
  ],
  neuroTitle: 'What is neurodiversity?',
  neuroIntro:
    'Brains do not all work the same way, and these differences are natural human variations. This is the principle of <strong>neurodiversity</strong>: a social, not only medical, approach that asks us to adapt the environment rather than "fix" the person.',
  neurodivergent: {
    title: 'Neurodivergent',
    text: 'A person whose neurological functioning departs from dominant social norms.',
  },
  neurotypical: {
    title: 'Neurotypical',
    text: 'A person whose functioning matches those norms.',
  },
  neuroProfilesTitle: 'Some neurodivergent profiles',
  neuroProfiles: [
    {
      title: 'ADHD',
      text: 'Difficulty with attention, impulsivity, sometimes hyperactivity. Organizing time and switching between tasks takes more effort.',
    },
    {
      title: 'Autism (ASD)',
      text: 'A different way of communicating and of perceiving stimulation: noise, light, unexpected changes.',
    },
    {
      title: 'DYS disorders',
      text: 'Dyslexia, dyscalculia, dyspraxia… Lasting, specific difficulties with reading, calculation or coordination.',
    },
    {
      title: 'Intellectual developmental disorder',
      text: 'A different learning pace, which benefits from clear and simple instructions.',
    },
    {
      title: 'Gilles de la Tourette syndrome',
      text: 'Involuntary motor or vocal tics, which get worse under pressure.',
    },
  ],
  strengthsTitle: 'Strengths, not only difficulties',
  strengthsText:
    'The article mentions creativity, systems and branching thinking, perseverance and honesty. These differences can fuel innovation and performance, as long as the tool is not one more obstacle.',
  actionsTitle: 'What Pomodoro Accessibility does about it',
  actions: [
    'Short sessions followed by breaks, to hold attention without exhaustion.',
    'A sober interface, with no flashing or imposed animation.',
    'Optional sounds, to avoid sensory overload.',
    'The OpenDyslexic font and well-spaced text.',
    'Clear feedback on every action, so you never have to guess what happened.',
  ],
  workTitle: 'In the workplace too',
  workText:
    'Neurodiversity concerns teams as well. A visual timer is a simple, discreet adjustment that helps everyone without singling anyone out.',
  workItems: [
    'Focus sessions in Pomodoro blocks, with breaks.',
    'Three milestones before the end, worked out from the chosen duration, to wrap up and change topic without an abrupt cut.',
    'A duration visible to all during meetings and interviews.',
    'Discreet notifications, sounds that can be turned off in an open space or when working remotely.',
  ],
  newTab: ' (new tab)',
  criteriaTitle: 'Standards we aim for',
  criteriaStatement:
    '<strong>Pomodoro Accessibility aims for</strong> <mark>RGAA 4.1</mark> (France) and <mark>WCAG 2.1 AA</mark> (international). <strong>Status: partially compliant.</strong>',
  criteriaNote:
    'Assessed with the automated axe-core tool and a code review, without a full manual audit or screen reader testing. 11 RGAA themes apply to this application.',
  badgesLabel: 'RGAA themes taken into account',
  badges: [
    'Images',
    'Colors',
    'Multimedia',
    'Tables',
    'Links and buttons',
    'Scripts and keyboard',
    'Mandatory elements',
    'Structure',
    'Forms',
    'Navigation',
    'Consultation',
  ],
  stackLabel: 'Built with',
  stack: [
    'Angular 22',
    'TypeScript 6',
    'RxJS 7',
    'Tailwind CSS 4',
    'Capacitor 8',
    'Java (widget Android)',
  ],
  declarationTitle: 'Accessibility statement',
  declarationIntro:
    'This accessibility statement applies to the Pomodoro Accessibility application, in its web and Android versions.',
  declLabels: {
    date: 'Published on',
    tech: 'Technologies used',
    env: 'Test environment',
    tools: 'Evaluation tools',
    pages: 'Pages assessed',
  },
  declEnv:
    'Chromium on macOS. No assistive technology was used: the screen reader journey has not been verified.',
  declTools:
    'axe-core 4.13 and contrast measured on the rendered page, both replayed automatically on every change, plus a code review.',
  nonAccessibleTitle: 'Non-accessible content',
  nonAccessibleItems: [
    'The dial is a slider whose activation also starts the timer, which departs from the expected behaviour for this kind of component. Its name and description say so (criteria 7.1 and 7.3).',
    'A full screen reader walkthrough has not been checked manually (criterion 7.1).',
  ],
  contactTitle: 'Contact',
  contactText:
    'If you cannot reach some content, report it so you can be pointed to an accessible alternative:',
  contactLink: 'open an issue on GitHub',
  remedyTitle: 'Remedies',
  remedyText:
    'If you find an accessibility failure that keeps you from a content or a feature, you report it and you get no answer, you are entitled to send your complaint or a referral to the Défenseur des droits. Several ways are open to you:',
  footerText:
    'Accessibility is built into <strong>every line of code</strong> of Pomodoro Accessibility.',
  officialRef: 'Official RGAA 4.1 reference (in French):',
};
