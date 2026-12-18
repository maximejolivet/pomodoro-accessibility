import { Injectable, computed, signal } from '@angular/core';
import { readPref, writePref } from '../helpers/storage';
import {
  LANGUAGES,
  RTL_LANGS,
  type Dictionary,
  type I18nKey,
  type Lang,
  type LangChoice,
} from './i18n.model';
import { loadDictionary } from './locales';
import { fr } from './locales/fr';

const LANG_KEY = 'lang';
const CODES: ReadonlySet<string> = new Set(LANGUAGES.map((l) => l.code));

function isLang(value: string | null): value is Lang {
  return value !== null && CODES.has(value);
}

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly choice = signal<LangChoice>(this.savedChoice());
  readonly lang = computed<Lang>(() => {
    const c = this.choice();
    return c === 'auto' ? this.systemLang() : c;
  });
  readonly dir = computed<'ltr' | 'rtl'>(() =>
    RTL_LANGS.has(this.lang()) ? 'rtl' : 'ltr',
  );

  /** Dictionnaire de la langue affichée. Le français sert de repli tant qu'il n'est pas chargé. */
  private readonly dict = signal<Dictionary>(fr);
  private readonly loaded = new Map<Lang, Dictionary>([['fr', fr]]);

  /** Résolue quand la langue de départ est chargée : l'app ne démarre qu'après, sans texte d'une autre langue. */
  readonly ready: Promise<void>;

  constructor() {
    this.applyDirection();
    this.ready = this.useLang(this.lang());
  }

  setChoice(choice: LangChoice): void {
    this.choice.set(choice);
    writePref(LANG_KEY, choice);
    this.applyDirection();
    void this.useLang(this.lang());
  }

  t(key: I18nKey, params?: Record<string, string | number>): string {
    let text = this.dict()[key] ?? fr[key];
    if (params) {
      for (const [name, value] of Object.entries(params)) {
        text = text.replace(`{${name}}`, String(value));
      }
    }
    return text;
  }

  /** Charge le dictionnaire d'une langue, puis l'affiche. Un choix fait entre-temps l'emporte. */
  private async useLang(lang: Lang): Promise<void> {
    let dict = this.loaded.get(lang);
    if (!dict) {
      dict = await loadDictionary(lang);
      this.loaded.set(lang, dict);
    }
    if (this.lang() !== lang) return;
    this.dict.set(dict);
    document.title = dict['app.name'];
  }

  private applyDirection(): void {
    document.documentElement.lang = this.lang();
    document.documentElement.dir = this.dir();
  }

  private savedChoice(): LangChoice {
    const saved = readPref(LANG_KEY);
    return isLang(saved) ? saved : 'auto';
  }

  /** Langue du système si elle est disponible, sinon l'anglais. */
  private systemLang(): Lang {
    const langs = navigator.languages?.length
      ? navigator.languages
      : [navigator.language || 'fr'];
    for (const tag of langs) {
      const base = tag.toLowerCase().split('-')[0];
      if (isLang(base)) return base;
    }
    return 'en';
  }
}
