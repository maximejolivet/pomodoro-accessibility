import {
  Component,
  Injector,
  ViewChild,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { LANGUAGES, type LangChoice } from '../../core/i18n/i18n.model';
import { PreferencesService } from '../../core/services/preferences.service';
import { SessionService } from '../../core/services/session.service';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { TimerDialComponent } from './dial/timer-dial.component';
import { RoutineRailComponent } from './routine/routine-rail.component';
import { RoutineDetailsComponent } from './routine/routine-details.component';
import { SettingsSheetComponent } from './sheet/settings-sheet.component';
import { TutorialComponent } from './tutorial/tutorial.component';
import { FlagComponent } from '../../shared/components/flag/flag.component';

/**
 * Page du minuteur : assemble le cadran, l'affichage, les contrôles et le panneau
 * de réglages. L'état du décompte vit dans `SessionService` ; il ne reste ici que
 * l'ouverture du panneau et la zone d'annonces pour les lecteurs d'écran.
 */
@Component({
  selector: 'app-timer-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    IconComponent,
    TimerDialComponent,
    RoutineRailComponent,
    RoutineDetailsComponent,
    SettingsSheetComponent,
    TutorialComponent,
    FlagComponent,
  ],
  templateUrl: './timer-page.component.html',
  styleUrl: './timer-page.component.css',
})
export class TimerPageComponent {
  readonly session = inject(SessionService);
  readonly prefs = inject(PreferencesService);
  readonly i18n = inject(I18nService);
  private readonly injector = inject(Injector);

  readonly languages = LANGUAGES;

  /**
   * Bandeau de fin : il reste tant que rien n'a été touché, là où la pulsation passe.
   * Sans lui, une personne sourde qui regardait ailleurs ne saurait pas que c'est fini.
   */
  readonly showEndBanner = computed(
    () => this.session.finished() && this.prefs.visualAlert() !== 'off',
  );

  /**
   * Tutoriel d'accueil : montré tant qu'il n'a pas été vu, c'est-à-dire au premier
   * lancement. « Revoir le tutoriel » remet la préférence à faux, ce qui le rouvre.
   */
  readonly showTutorial = computed(() => !this.prefs.tutorialSeen());

  @ViewChild(TimerDialComponent) private dial?: TimerDialComponent;

  showSheet = false;

  /** Nom du sélecteur : « Langue : Français », ou « Langue : Auto (Français) ». */
  pickerTitle(): string {
    const choice = this.i18n.choice();
    const current =
      this.languages.find((l) => l.code === this.i18n.lang())?.label ?? '';
    const shown =
      choice === 'auto'
        ? `${this.i18n.t('settings.languageAuto')} (${current})`
        : current;
    return `${this.i18n.t('settings.language')} : ${shown}`;
  }

  /** Liste des langues, ouverte depuis le drapeau sous le bouton d'accessibilité. */
  readonly langOpen = signal(false);

  toggleLang(): void {
    this.langOpen.update((open) => !open);
  }

  closeLang(): void {
    if (!this.langOpen()) return;
    this.langOpen.set(false);
    document.getElementById('lang-toggle')?.focus();
  }

  chooseLang(choice: LangChoice): void {
    this.i18n.setChoice(choice);
    this.closeLang();
  }

  openSheet(): void {
    this.showSheet = true;
  }

  /** Le panneau rend la main : on remet le focus sur le bouton qui l'a ouvert. */
  onSheetClosed(): void {
    this.showSheet = false;
    // Sauf si le panneau s'est fermé pour laisser place au tutoriel, qui prend le focus
    if (this.showTutorial()) return;
    // La page ne sort de `inert` qu'au rendu : un focus immédiat serait ignoré
    afterNextRender(() => this.dial?.focusSettingsButton(), {
      injector: this.injector,
    });
  }

  /** Vu, passé ou revu : dans les trois cas il ne se remontrera pas tout seul. */
  onTutorialClosed(): void {
    this.prefs.setTutorialSeen(true);
    // La page ne sort de `inert` qu'au rendu : on attend qu'il soit fait pour donner le focus
    afterNextRender(() => this.dial?.focusMainButton(), {
      injector: this.injector,
    });
  }
}
