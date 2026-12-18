import {
  Component,
  ElementRef,
  HostListener,
  effect,
  inject,
  viewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../../core/i18n/i18n.service';
import type { Routine, RoutineStep } from '../../../core/models/routine.model';
import {
  routineRounds,
  routineSeconds,
} from '../../../core/models/routine.model';
import { SessionService } from '../../../core/services/session.service';
import { IconsService } from '../../../core/services/icons.service';
import { IconComponent } from '../../../shared/components/icon/icon.component';

/**
 * Détail de la routine, en panneau plein hauteur à gauche : toutes les étapes, leur durée,
 * ce qui est fait, ce qui se joue, ce qui vient. Ouvert depuis la barre de progression.
 */
@Component({
  selector: 'app-routine-details',
  standalone: true,
  imports: [CommonModule, IconComponent],
  templateUrl: './routine-details.component.html',
  styleUrl: './routine-details.component.css',
})
export class RoutineDetailsComponent {
  readonly session = inject(SessionService);
  readonly i18n = inject(I18nService);
  readonly iconsService = inject(IconsService);

  readonly routine = this.session.activeRoutine;
  readonly open = this.session.routineDetailsOpen;

  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');
  private returnFocus: HTMLElement | null = null;

  constructor() {
    effect(() => {
      // Le routine s'arrête pendant que le panneau est ouvert : on le referme avec elle.
      if (!this.routine()) this.open.set(false);
      if (this.open()) {
        this.returnFocus = document.activeElement as HTMLElement | null;
        setTimeout(() =>
          this.panel()
            ?.nativeElement.querySelector<HTMLElement>('.close')
            ?.focus(),
        );
      }
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) this.close();
  }

  close(): void {
    this.open.set(false);
    this.returnFocus?.focus();
    this.returnFocus = null;
  }

  /** Choisir une étape la lance, à partir de là : le panneau se referme pour laisser voir le cadran. */
  goTo(index: number): void {
    this.session.goToStep(index);
    this.close();
  }

  quit(): void {
    this.close();
    this.session.exitRoutine();
  }

  stepName(step: RoutineStep): string {
    return this.session.presetName(step) || this.i18n.t('routine.stepUntitled');
  }

  /** « 1 minute 30 secondes », écrit en entier : c'est le panneau de détail. */
  longDuration(seconds: number): string {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    const parts: string[] = [];
    if (m)
      parts.push(`${m} ${this.i18n.t(m > 1 ? 'unit.minutes' : 'unit.minute')}`);
    if (s)
      parts.push(`${s} ${this.i18n.t(s > 1 ? 'unit.seconds' : 'unit.second')}`);
    return parts.join(' ');
  }

  /** Temps restant de l'étape en cours, « 4:12 ». */
  remaining(): string {
    // Avant le démarrage, l'étape en cours affiche sa durée complète, pas 0:00.
    const started = this.session.isRunning() || this.session.isPaused();
    const t = Math.max(
      0,
      Math.round(
        started ? this.session.timeLeft() : this.session.durationSeconds(),
      ),
    );
    return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  }

  isCurrent(index: number): boolean {
    return !this.session.routineDone() && index === this.session.routineIndex();
  }

  isDone(index: number): boolean {
    return this.session.routineDone() || index < this.session.routineIndex();
  }

  /** L'état est écrit, pas seulement montré par la couleur. */
  status(index: number): string {
    if (this.isDone(index)) return this.i18n.t('routine.stepDone');
    if (this.isCurrent(index))
      return `${this.i18n.t('routine.stepCurrent')} · ${this.remaining()}`;
    return this.i18n.t('routine.todo');
  }

  /** « 4 étapes · 43 min », et le tour si la routine se répète. */
  summary(routine: Routine): string {
    const total = routineSeconds(routine);
    const base = this.i18n.t('routine.summary', {
      n: routine.steps.length,
      m: Math.round(total / 60),
    });
    const rounds = routineRounds(routine);
    return rounds > 1
      ? `${base} · ${this.i18n.t('routine.roundsTimes', { n: rounds })}`
      : base;
  }
}
