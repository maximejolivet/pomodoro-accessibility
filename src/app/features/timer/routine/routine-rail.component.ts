import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../../core/i18n/i18n.service';
import { IconsService } from '../../../core/services/icons.service';
import { IconComponent } from '../../../shared/components/icon/icon.component';
import { SessionService } from '../../../core/services/session.service';

/** Hauteur minimale d'un segment, en % de la barre : une étape de 5 s doit rester visible. */
const MIN_SEGMENT_PCT = 3;

/**
 * Hauteurs en % qui totalisent 100 : les étapes sous le plancher le prennent, les autres
 * se partagent le reste au prorata de leur durée. Trop d'étapes courtes pour le plancher :
 * on répartit à parts égales.
 */
function segmentHeights(seconds: number[], total: number): number[] {
  const pct = seconds.map((s) => (s / total) * 100);
  const short = pct.map((p) => p < MIN_SEGMENT_PCT);
  const shortCount = short.filter(Boolean).length;
  const longSum = pct.reduce((sum, p, i) => (short[i] ? sum : sum + p), 0);
  const rest = 100 - shortCount * MIN_SEGMENT_PCT;
  if (rest <= 0 || longSum === 0) return pct.map(() => 100 / pct.length);
  return pct.map((p, i) => (short[i] ? MIN_SEGMENT_PCT : (p * rest) / longSum));
}

/**
 * Barre de progression de la routine, à gauche de l'écran : un segment par étape, dont la
 * hauteur suit la durée. Un clic ouvre le détail, où l'on choisit l'étape.
 */
@Component({
  selector: 'app-routine-rail',
  standalone: true,
  imports: [CommonModule, IconComponent],
  templateUrl: './routine-rail.component.html',
  styleUrl: './routine-rail.component.css',
})
export class RoutineRailComponent {
  readonly session = inject(SessionService);
  readonly i18n = inject(I18nService);
  readonly iconsService = inject(IconsService);

  /**
   * Un segment par étape, haut en bas dans l'ordre. Le remplissage monte avec le temps
   * réellement écoulé : plein pour une étape faite, partiel pour l'étape en cours.
   */
  readonly rail = computed(() => {
    const routine = this.session.activeRoutine();
    if (!routine) return null;
    const total = routine.steps.reduce((sum, s) => sum + s.seconds, 0) || 1;
    const heights = segmentHeights(
      routine.steps.map((s) => s.seconds),
      total,
    );
    const index = this.session.routineIndex();
    const finished = this.session.routineDone();
    // Avant le démarrage, le temps restant vaut 0 : sans cette garde, l'étape paraîtrait finie.
    const started = this.session.isRunning() || this.session.isPaused();
    const dur = this.session.durationSeconds();
    const frac = finished
      ? 1
      : started && dur > 0
        ? Math.min(1, Math.max(0, 1 - this.session.timeLeft() / dur))
        : 0;
    let offset = 0;
    const segments = routine.steps.map((step, i) => {
      const status =
        finished || i < index ? 'done' : i === index ? 'current' : 'todo';
      const filled =
        status === 'done' ? 100 : status === 'current' ? frac * 100 : 0;
      const height = heights[i];
      const segment = {
        id: step.id,
        color: step.color,
        top: offset,
        height,
        status,
        filled,
      };
      offset += height;
      return segment;
    });
    // L'étape en cours, à côté de l'onglet : rien une fois la routine terminée
    const current = finished ? null : (routine.steps[index] ?? null);
    return {
      segments,
      name: this.session.routineName(routine),
      icon: this.iconsService.resolveIcon(routine.icon),
      task: current
        ? { name: this.session.presetName(current), color: current.color }
        : null,
    };
  });

  openDetails(): void {
    this.session.routineDetailsOpen.set(true);
  }
}
