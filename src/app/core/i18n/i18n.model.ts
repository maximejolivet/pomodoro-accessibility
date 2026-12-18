/** Clés de traduction, typées d'après le français : une clé manquante ailleurs ne compile pas. */
import type { fr } from './locales/fr';

export type I18nKey = keyof typeof fr;
export type Dictionary = Record<I18nKey, string>;

/**
 * Langues disponibles. Pour en ajouter une : un fichier dans `locales/` (et `texts/` pour la
 * page d'accessibilité), une entrée dans cette union, dans `LANGUAGES`, dans les chargeurs
 * `locales/index.ts` et `accessibility.i18n.ts` - et dans `RTL_LANGS` si elle s'écrit de
 * droite à gauche.
 */
export type Lang = 'fr' | 'en' | 'es' | 'de' | 'it' | 'pt' | 'ar' | 'ja';
export type LangChoice = Lang | 'auto';

export const LANGUAGES: { code: Lang; label: string }[] = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'de', label: 'Deutsch' },
  { code: 'it', label: 'Italiano' },
  { code: 'pt', label: 'Português' },
  { code: 'ar', label: 'العربية' },
  { code: 'ja', label: '日本語' },
];

/**
 * Langues écrites de droite à gauche. Aucune : l'arabe garde la même mise en page que les autres
 * langues (rien n'est mis en miroir), seul le texte est en arabe.
 */
export const RTL_LANGS: ReadonlySet<Lang> = new Set<Lang>();
