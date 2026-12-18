import type { Dictionary, Lang } from '../i18n.model';

/**
 * Un dictionnaire par langue, chargé quand on en a besoin : seule la langue affichée est
 * téléchargée. Le français est aussi le repli de `I18nService`, il reste donc dans le bundle
 * principal.
 */
const LOADERS: Record<Lang, () => Promise<Dictionary>> = {
  fr: () => import('./fr').then((m) => m.fr),
  en: () => import('./en').then((m) => m.en),
  es: () => import('./es').then((m) => m.es),
  de: () => import('./de').then((m) => m.de),
  it: () => import('./it').then((m) => m.it),
  pt: () => import('./pt').then((m) => m.pt),
  ar: () => import('./ar').then((m) => m.ar),
  ja: () => import('./ja').then((m) => m.ja),
};

export function loadDictionary(lang: Lang): Promise<Dictionary> {
  return LOADERS[lang]();
}
