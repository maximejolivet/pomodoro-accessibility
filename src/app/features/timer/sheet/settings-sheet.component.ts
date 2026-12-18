import {
  Component,
  ElementRef,
  HostListener,
  effect,
  inject,
  input,
  output,
  untracked,
  viewChild,
  viewChildren,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../../core/i18n/i18n.service';
import type { Preset } from '../../../core/models/preset.model';
import { SessionService } from '../../../core/services/session.service';
import type { SheetTab } from '../timer.model';
import { ModesTabComponent } from './modes-tab.component';
import { SettingsTabComponent } from './settings-tab.component';

const TABS: SheetTab[] = ['modes', 'settings'];

/** Glisser au-delà de cette distance (px) ferme la feuille ; en deçà, elle revient. */
const CLOSE_DISTANCE = 96;
/** Un coup de doigt vif (px/ms) ferme aussi, dès une petite distance. */
const FLICK_DISTANCE = 24;
const FLICK_SPEED = 0.6;

interface HandleDrag {
  startY: number;
  lastY: number;
  lastTime: number;
  dy: number;
  speed: number;
}

/** Panneau coulissant modal : onglets Modes / Stats / Réglages. */
@Component({
  selector: 'app-settings-sheet',
  standalone: true,
  imports: [CommonModule, ModesTabComponent, SettingsTabComponent],
  templateUrl: './settings-sheet.component.html',
  styleUrl: './settings-sheet.component.css',
})
export class SettingsSheetComponent {
  private readonly session = inject(SessionService);
  readonly i18n = inject(I18nService);

  readonly open = input.required<boolean>();
  readonly closed = output<void>();

  readonly tabs = TABS;
  tab: SheetTab = 'modes';

  private readonly dialog = viewChild<ElementRef<HTMLElement>>('dialog');
  private readonly tabButtons =
    viewChildren<ElementRef<HTMLButtonElement>>('tabButton');
  private readonly modesTab = viewChild(ModesTabComponent);

  constructor() {
    effect(() => {
      const open = this.open();
      untracked(() => {
        if (open) {
          // Le panneau ne sort de `inert` qu'au rendu : on attend pour donner le focus.
          // Il va sur l'onglet actif, d'où les flèches gauche / droite fonctionnent aussitôt.
          setTimeout(() => {
            const active = this.tabButtons()[TABS.indexOf(this.tab)];
            (active?.nativeElement ?? this.dialog()?.nativeElement)?.focus();
          });
        } else {
          this.modesTab()?.reset();
        }
      });
    });
  }

  get selectedPreset(): Preset {
    return this.session.selectedPreset();
  }

  close(): void {
    this.closed.emit();
  }

  private drag: HandleDrag | null = null;

  /** Le doigt (ou la souris) attrape la poignée : la feuille suit, sans transition. */
  onHandleDown(event: PointerEvent): void {
    if (!this.open()) return;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    this.drag = {
      startY: event.clientY,
      lastY: event.clientY,
      lastTime: event.timeStamp,
      dy: 0,
      speed: 0,
    };
    this.dialog()?.nativeElement.style.setProperty('transition', 'none');
  }

  onHandleMove(event: PointerEvent): void {
    const sheet = this.dialog()?.nativeElement;
    if (!this.drag || !sheet) return;
    const d = this.drag;
    const elapsed = event.timeStamp - d.lastTime;
    if (elapsed > 0) d.speed = (event.clientY - d.lastY) / elapsed;
    d.lastY = event.clientY;
    d.lastTime = event.timeStamp;
    // Vers le haut, la feuille ne bouge pas : on ne tire que vers le bas.
    d.dy = Math.max(0, event.clientY - d.startY);
    // `translateY` et non `translate(-50%, …)` : la règle `.sheet[role="dialog"]` pose son propre
    // positionnement, sans le décalage de moitié. Un `-50%` ici jetait la feuille à gauche.
    sheet.style.setProperty('transform', `translateY(${d.dy}px)`);
  }

  /** Lâcher : ferme si le geste est assez long ou assez vif, sinon la feuille revient. */
  onHandleUp(): void {
    const drag = this.drag;
    if (!drag) return;
    const sheet = this.dialog()?.nativeElement;
    const closes =
      drag.dy > CLOSE_DISTANCE ||
      (drag.dy > FLICK_DISTANCE && drag.speed > FLICK_SPEED);
    this.drag = null;
    if (!sheet) return;
    if (closes) {
      // La feuille part vers le bas avec la transition, puis le style posé ici est rendu
      // à la classe : sinon la feuille resterait en position fermée à la réouverture.
      sheet.style.removeProperty('transition');
      sheet.style.setProperty('transform', 'translateY(100%)');
      this.close();
      setTimeout(() => sheet.style.removeProperty('transform'));
    } else {
      sheet.style.removeProperty('transform');
      sheet.style.removeProperty('transition');
    }
  }

  /** Geste interrompu (appel, défilement natif) : la feuille revient, sans se fermer. */
  onHandleCancel(): void {
    this.drag = null;
    const sheet = this.dialog()?.nativeElement;
    sheet?.style.removeProperty('transform');
    sheet?.style.removeProperty('transition');
  }

  /** Échap ferme la modale, où que soit le focus. */
  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) {
      this.close();
    }
  }

  setTab(tab: SheetTab): void {
    this.modesTab()?.reset();
    this.tab = tab;
  }

  /** Flèches gauche / droite sur la liste d'onglets, comme le veut le motif ARIA. */
  selectPrevTab(): void {
    this.moveTab(-1);
  }

  selectNextTab(): void {
    this.moveTab(1);
  }

  private moveTab(delta: number): void {
    const index = (TABS.indexOf(this.tab) + delta + TABS.length) % TABS.length;
    this.setTab(TABS[index]);
    this.tabButtons()[index]?.nativeElement.focus();
  }
}
