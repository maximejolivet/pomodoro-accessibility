import type { Lang } from '../../core/i18n/i18n.model';

export interface Entry {
  title: string;
  text: string;
}

export interface A11yText {
  pageTitle: string;
  back: string;
  skip: string;
  h1: string;
  heroTitle: string;
  heroText: string;
  modesTitle: string;
  kbdTitle: string;
  kbdIntro: string;
  kbdTab: string;
  kbdArrowLeft: string;
  kbdArrowRight: string;
  kbdArrows: string;
  kbdPages: string;
  kbdEsc: string;
  kbdFocus: string;
  srTitle: string;
  srIntro: string;
  srItems: string[];
  visualTitle: string;
  visualIntro: string;
  visualItems: string[];
  structureTitle: string;
  structureIntro: string;
  structureItems: string[];
  comfortTitle: string;
  comfortIntro: string;
  comfortItems: string[];
  profilesTitle: string;
  profiles: Entry[];
  neuroTitle: string;
  neuroIntro: string;
  neurodivergent: Entry;
  neurotypical: Entry;
  neuroProfilesTitle: string;
  neuroProfiles: Entry[];
  strengthsTitle: string;
  strengthsText: string;
  actionsTitle: string;
  actions: string[];
  workTitle: string;
  workText: string;
  workItems: string[];
  newTab: string;
  criteriaTitle: string;
  criteriaStatement: string;
  criteriaNote: string;
  badgesLabel: string;
  badges: string[];
  stackLabel: string;
  /** Noms propres : la même liste dans toutes les langues. */
  stack: string[];
  declarationTitle: string;
  /** Engagement : la phrase que le décret n° 2019-768 attend en tête de déclaration. */
  declCommitment: string;
  declarationIntro: string;
  /** Cette application n'entre pas dans le champ de l'article 47 : la déclaration est volontaire. */
  declVoluntary: string;
  conformityTitle: string;
  conformityText: string;
  testsTitle: string;
  testsText: string;
  nonAccessibleTitle: string;
  nonComplianceTitle: string;
  nonAccessibleItems: string[];
  derogationsTitle: string;
  derogationsText: string;
  notSubjectTitle: string;
  notSubjectText: string;
  establishedTitle: string;
  declLabels: {
    date: string;
    tech: string;
    env: string;
    tools: string;
    pages: string;
  };
  declTech: string;
  declEnv: string;
  declTools: string;
  declPages: string;
  contactTitle: string;
  contactText: string;
  contactLink: string;
  remedyTitle: string;
  remedyText: string;
  remedyItems: string[];
  footerText: string;
  officialRef: string;
}

/** Date d'établissement de la déclaration d'accessibilité (ISO, formatée à l'affichage). */
export const DECLARATION_DATE = '2026-09-25';

/**
 * Textes de la page, une langue à la fois : chaque langue est un module à part, chargé
 * quand on l'affiche. Ajouter une langue : un fichier dans `texts/`, une ligne ici.
 */
const LOADERS: Record<Lang, () => Promise<{ text: A11yText }>> = {
  fr: () => import('./texts/fr'),
  en: () => import('./texts/en'),
  es: () => import('./texts/es'),
  de: () => import('./texts/de'),
  it: () => import('./texts/it'),
  pt: () => import('./texts/pt'),
  ar: () => import('./texts/ar'),
  ja: () => import('./texts/ja'),
};

export function loadA11yText(lang: Lang): Promise<A11yText> {
  return LOADERS[lang]().then((m) => m.text);
}
