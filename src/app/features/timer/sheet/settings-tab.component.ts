import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { I18nService } from '../../../core/i18n/i18n.service';
import { LANGUAGES, LangChoice } from '../../../core/i18n/i18n.model';
import { PreferencesService } from '../../../core/services/preferences.service';
import { SessionService } from '../../../core/services/session.service';
import { IconComponent } from '../../../shared/components/icon/icon.component';
import { FlagComponent } from '../../../shared/components/flag/flag.component';
import { canKeepAwake, canVibrate } from '../../../core/helpers/capabilities';

/** Onglet « Réglages » : thème, son, langue, tutoriel. */
@Component({
  selector: 'app-settings-tab',
  standalone: true,
  imports: [CommonModule, FormsModule, IconComponent, FlagComponent],
  templateUrl: './settings-tab.component.html',
  styleUrl: './settings-tab.component.css'
})
export class SettingsTabComponent {
  readonly session = inject(SessionService);
  readonly prefs = inject(PreferencesService);
  readonly i18n = inject(I18nService);

  @Output() readonly closeSheet = new EventEmitter<void>();

  readonly languages = LANGUAGES;

  /** Un réglage qui ne peut rien faire sur cette plateforme n'est pas affiché. */
  readonly hasVibration = canVibrate();
  readonly hasKeepAwake = canKeepAwake();

  setLanguage(choice: LangChoice): void {
    this.i18n.setChoice(choice);
  }
}
