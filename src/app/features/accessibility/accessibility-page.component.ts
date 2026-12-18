import {
  AfterViewInit,
  Component,
  ElementRef,
  Injector,
  OnDestroy,
  ViewChild,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Title } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import type { IconName } from '../../core/services/icons.service';
import { IconComponent } from '../../shared/components/icon/icon.component';
import {
  DECLARATION_DATE,
  loadA11yText,
  type A11yText,
} from './accessibility.i18n';

const PROFILE_ICONS: IconName[] = [
  'blind',
  'keyboard',
  'search',
  'hearing',
  'brain',
  'font',
  'image',
];

@Component({
  selector: 'app-accessibility-page',
  standalone: true,
  imports: [CommonModule, RouterModule, IconComponent],
  templateUrl: './accessibility-page.component.html',
  styleUrls: ['./accessibility-page.component.css'],
})
export class AccessibilityPageComponent implements OnDestroy {
  readonly profileIcons = PROFILE_ICONS;
  readonly i18n = inject(I18nService);
  private readonly titleService = inject(Title);
  private readonly previousTitle = this.titleService.getTitle();

  /** Textes de la langue affichée ; la page attend qu'ils soient chargés. */
  readonly texts = signal<A11yText | null>(null);
  private readonly injector = inject(Injector);
  private focused = false;

  /**
   * Lien d'évitement. Le lien ordinaire change l'URL en « #contenu-principal », et le
   * routeur, qui ne connaît pas ce fragment, renvoie sur le minuteur : on déplace le focus
   * à la main, sans toucher à l'adresse.
   */
  skipToContent(event: Event): void {
    event.preventDefault();
    document.getElementById('contenu-principal')?.focus();
  }

  /** Date d'établissement de la déclaration, écrite dans la langue affichée. */
  readonly declarationDate = computed(() =>
    new Intl.DateTimeFormat(this.i18n.lang(), { dateStyle: 'long' }).format(
      new Date(DECLARATION_DATE),
    ),
  );

  @ViewChild('pageTitle') private pageTitle?: ElementRef<HTMLElement>;

  constructor() {
    effect(() => {
      const lang = this.i18n.lang();
      loadA11yText(lang).then((t) => {
        if (this.i18n.lang() !== lang) return;
        this.texts.set(t);
        this.titleService.setTitle(t.pageTitle);
        if (!this.focused) {
          this.focused = true;
          // Le titre reçoit le focus une fois la page rendue, pour que les lecteurs d'écran annoncent la page.
          afterNextRender(
            () => this.pageTitle?.nativeElement.focus({ preventScroll: true }),
            { injector: this.injector },
          );
        }
      });
    });
  }

  ngOnDestroy(): void {
    this.titleService.setTitle(this.previousTitle);
  }
}
