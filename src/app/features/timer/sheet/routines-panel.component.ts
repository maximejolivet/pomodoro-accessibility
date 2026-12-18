import {
  Component,
  ElementRef,
  EventEmitter,
  Output,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PRESET_COLORS } from '../../../core/constants/preset.constants';
import {
  MAX_ROUNDS,
  MAX_STEPS,
  STEP_DURATIONS,
  STEP_ICONS,
} from '../../../core/constants/routine.constants';
import { I18nService } from '../../../core/i18n/i18n.service';
import type { I18nKey } from '../../../core/i18n/i18n.model';
import type { Routine, RoutineStep } from '../../../core/models/routine.model';
import {
  routineRounds,
  routineTotalSeconds,
} from '../../../core/models/routine.model';
import { RoutineService } from '../../../core/services/routine.service';
import { SessionService } from '../../../core/services/session.service';
import { IconsService } from '../../../core/services/icons.service';
import { IconComponent } from '../../../shared/components/icon/icon.component';
import type { RoutineDraft, RoutineStepDraft } from '../timer.model';

/**
 * Section « Routines » de l'onglet Modes : la liste des routines, et leur éditeur.
 *
 * L'éditeur occupe tout l'onglet pendant qu'il est ouvert (`editing`) : une liste de
 * modes au-dessus d'une liste d'étapes ferait deux listes concurrentes à l'écran.
 */
/** Rapport de contraste WCAG entre deux couleurs RGB. */
function contrast(a: number[], b: number[]): number {
  const luminance = (c: number[]) => {
    const [r, g, b2] = c.map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b2;
  };
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

@Component({
  selector: 'app-routines-panel',
  standalone: true,
  imports: [CommonModule, FormsModule, IconComponent],
  templateUrl: './routines-panel.component.html',
  styleUrl: './routines-panel.component.css',
})
export class RoutinesPanelComponent {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly session = inject(SessionService);
  readonly routineService = inject(RoutineService);
  readonly i18n = inject(I18nService);
  readonly iconsService = inject(IconsService);

  /** Prévient l'onglet : pendant l'édition, il cache les modes. */
  @Output() readonly editing = new EventEmitter<boolean>();
  @Output() readonly closeSheet = new EventEmitter<void>();

  readonly maxSteps = MAX_STEPS;
  readonly maxRounds = MAX_ROUNDS;
  /** Le curseur de durée parcourt la liste des durées : sa valeur est un rang, pas des secondes. */
  readonly lastDuration = STEP_DURATIONS.length - 1;
  readonly stepIcons = STEP_ICONS;
  readonly presetColors = PRESET_COLORS;

  readonly draft = signal<RoutineDraft | null>(null);
  /** Étape dépliée : son nom, sa durée, son pictogramme et sa couleur. */
  readonly openStep = signal<string | null>(null);
  /** Action destructive en attente de second appui. */
  readonly confirming = signal<'delete' | 'restore' | null>(null);

  readonly activeRoutineId = computed(
    () => this.session.activeRoutine()?.id ?? null,
  );

  /**
   * Les sept jours, lundi d'abord, nommés par le navigateur : une lettre sur le bouton,
   * le nom entier pour les lecteurs d'écran, dans les sept langues et sans rien traduire.
   */
  routineName(routine: Routine): string {
    return this.session.routineName(routine);
  }

  stepName(step: RoutineStep | RoutineStepDraft): string {
    return this.rawName(step) || this.i18n.t('routine.stepUntitled');
  }

  /** Nom réel de l'étape : celui qui est saisi, ou la traduction d'une étape livrée. */
  private rawName(step: RoutineStep | RoutineStepDraft): string {
    return step.name || (step.nameKey ? this.i18n.t(step.nameKey) : '');
  }

  /** Une étape en cours d'édition : le nom traduit se remplit, la durée reste en secondes. */
  private toDraft(step: RoutineStep): RoutineStepDraft {
    return { ...step, name: this.rawName(step) };
  }

  /** Rang de la durée dans la liste : la plus proche, quand une valeur ancienne tombe entre deux. */
  durationIndex(step: RoutineStepDraft): number {
    let best = 0;
    for (let i = 1; i < STEP_DURATIONS.length; i++) {
      if (
        Math.abs(STEP_DURATIONS[i] - step.seconds) <
        Math.abs(STEP_DURATIONS[best] - step.seconds)
      )
        best = i;
    }
    return best;
  }

  setDurationIndex(step: RoutineStepDraft, index: number): void {
    step.seconds =
      STEP_DURATIONS[
        Math.max(0, Math.min(this.lastDuration, Math.round(index)))
      ];
  }

  durationLabel(seconds: number): string {
    return this.session.durationLabel(seconds);
  }

  shortDuration(seconds: number): string {
    return this.session.shortDuration(seconds);
  }

  /** « Une seule fois » ou « 8 fois » : le nombre nu ne dirait pas de quoi il parle. */
  roundsLabel(rounds: number): string {
    return rounds <= 1
      ? this.i18n.t('routine.roundsOnce')
      : this.i18n.t('routine.roundsTimes', { n: rounds });
  }

  /** Nom accessible de la carte : « Lancer Matin ». */
  startLabel(routine: Routine): string {
    return this.i18n.t('routine.start', { name: this.routineName(routine) });
  }

  /** « 4 étapes · 33 min », tours compris : c'est le temps que la routine prendra vraiment. */
  summary(routine: Routine): string {
    const rounds = routineRounds(routine);
    const summary = this.i18n.t('routine.summary', {
      n: routine.steps.length,
      m: Math.round(routineTotalSeconds(routine) / 60),
    });
    return rounds > 1 ? `${summary} · ×${rounds}` : summary;
  }

  /** Nom d'un pictogramme pour les lecteurs d'écran : sans lui, le bouton est muet. */
  iconLabel(icon: string): string {
    return this.i18n.t(`icon.${icon}` as I18nKey);
  }

  /**
   * Fond et texte de la carte chargée, pleine couleur : le texte est blanc ou encre, celui
   * qui tient le contraste WCAG AA (4,5:1). Si aucun ne tient, le fond est foncé juste assez
   * pour que le blanc passe.
   */
  activeTone(hex: string): { bg: string; ink: string } {
    const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    const white = [255, 255, 255];
    const ink = [27, 31, 35];
    if (contrast(rgb, white) >= 4.5) return { bg: hex, ink: '#fff' };
    if (contrast(rgb, ink) >= 4.5) return { bg: hex, ink: '#1b1f23' };
    for (let k = 0; k <= 1; k += 0.01) {
      const shade = rgb.map((v) => Math.round(v * (1 - k)));
      if (contrast(shade, white) >= 4.5) {
        return {
          bg: '#' + shade.map((v) => v.toString(16).padStart(2, '0')).join(''),
          ink: '#fff',
        };
      }
    }
    return { bg: '#000000', ink: '#fff' };
  }

  colorLabel(hex: string): string {
    const names: Record<string, I18nKey> = {
      '#8b6fd6': 'color.purple',
      '#d63f4f': 'color.red',
      '#ef7d2d': 'color.orange',
      '#f3a52b': 'color.amber',
      '#c3cd36': 'color.lime',
      '#56b27b': 'color.green',
      '#5aa9c4': 'color.cyan',
      '#5d6db3': 'color.blue',
      '#b24f97': 'color.magenta',
      '#56636a': 'color.gray',
    };
    const key = names[hex];
    return key ? this.i18n.t(key) : hex;
  }

  // ---------- Liste ----------

  /** Charge la routine et ferme le panneau : la première étape attend sur le cadran. */
  start(routine: Routine): void {
    this.session.startRoutine(routine);
    this.closeSheet.emit();
  }

  edit(routine: Routine): void {
    this.confirming.set(null);
    this.openStep.set(null);
    this.setDraft({
      routine,
      name: this.routineName(routine),
      icon: routine.icon,
      steps: routine.steps.map((step) => this.toDraft(step)),
      rounds: routineRounds(routine),
      workout: routine.workout === true,
      isNew: false,
    });
  }

  create(): void {
    const routine = this.routineService.newRoutine();
    this.confirming.set(null);
    this.setDraft({
      routine,
      name: '',
      icon: routine.icon,
      steps: routine.steps.map((step) => this.toDraft(step)),
      rounds: 1,
      workout: false,
      isNew: true,
    });
    this.openStep.set(routine.steps[0].id);
  }

  restoreDefaults(): void {
    if (this.confirming() !== 'restore') {
      this.confirming.set('restore');
      return;
    }
    this.routineService.restoreDefaults();
    this.session.syncRoutine(
      this.routineService.byId(this.activeRoutineId()) ?? null,
      this.activeRoutineId() ?? '',
    );
    this.confirming.set(null);
  }

  /** Remet la section à plat (fermeture du panneau, changement d'onglet). */
  reset(): void {
    this.setDraft(null);
    this.openStep.set(null);
    this.confirming.set(null);
  }

  // ---------- Éditeur ----------

  toggleStep(id: string): void {
    this.openStep.update((open) => (open === id ? null : id));
    this.revealChosenIcons();
  }

  addStep(): void {
    const draft = this.draft();
    if (!draft || draft.steps.length >= MAX_STEPS) return;
    const step = this.routineService.newStep();
    draft.steps.push(this.toDraft(step));
    this.openStep.set(step.id);
    this.revealChosenIcons();
  }

  moveStep(index: number, delta: number): void {
    const draft = this.draft();
    const target = index + delta;
    if (!draft || target < 0 || target >= draft.steps.length) return;
    const steps = draft.steps;
    [steps[index], steps[target]] = [steps[target], steps[index]];
  }

  removeStep(index: number): void {
    const draft = this.draft();
    // Une routine sans étape ne pourrait pas se jouer : la dernière ne s'enlève pas
    if (!draft || draft.steps.length <= 1) return;
    const [removed] = draft.steps.splice(index, 1);
    if (this.openStep() === removed.id) this.openStep.set(null);
  }

  /** L'interrupteur dit ce que l'étape fait aux statistiques, pas sa « nature ». */
  setCounted(step: RoutineStepDraft, counted: boolean): void {
    step.kind = counted ? 'focus' : 'break';
  }

  save(): void {
    const draft = this.draft();
    if (!draft) return;
    const saved: Routine = {
      id: draft.routine.id,
      ...this.label(
        draft.name,
        draft.routine.nameKey,
        this.i18n.t('routine.new'),
      ),
      icon: draft.icon,
      rounds: Math.max(1, Math.min(MAX_ROUNDS, Math.round(draft.rounds))),
      workout: draft.workout,
      steps: draft.steps.map((step) => ({
        id: step.id,
        ...this.label(
          step.name,
          step.nameKey,
          this.i18n.t('routine.stepUntitled'),
        ),
        icon: step.icon,
        seconds: step.seconds,
        color: step.color,
        kind: step.kind,
      })),
    };
    this.routineService.save(saved);
    this.session.syncRoutine(saved, saved.id);
    this.setDraft(null);
    this.openStep.set(null);
  }

  remove(): void {
    const draft = this.draft();
    if (!draft) return;
    if (this.confirming() !== 'delete') {
      this.confirming.set('delete');
      return;
    }
    this.routineService.remove(draft.routine.id);
    this.session.syncRoutine(null, draft.routine.id);
    this.setDraft(null);
    this.confirming.set(null);
  }

  cancel(): void {
    this.setDraft(null);
    this.openStep.set(null);
    this.confirming.set(null);
  }

  /** Nom par défaut inchangé : la traduction automatique est conservée. */
  private label(name: string, nameKey: I18nKey | undefined, fallback: string) {
    const trimmed = name.trim();
    const keepKey =
      !!nameKey && (trimmed === '' || trimmed === this.i18n.t(nameKey));
    return {
      name: keepKey ? '' : trimmed || fallback,
      nameKey: keepKey ? nameKey : undefined,
    };
  }

  /**
   * Amène le pictogramme choisi dans la partie visible de sa grille : sans cela, il faut
   * faire défiler trente-deux images pour retrouver celui qui est déjà sélectionné.
   */
  private revealChosenIcons(): void {
    setTimeout(() => {
      const host = this.host.nativeElement as HTMLElement;
      for (const grid of host.querySelectorAll<HTMLElement>('.icons')) {
        const chosen = grid.querySelector<HTMLElement>('.icon.active');
        if (chosen)
          grid.scrollTop =
            chosen.offsetTop - (grid.clientHeight - chosen.clientHeight) / 2;
      }
    });
  }

  private setDraft(draft: RoutineDraft | null): void {
    this.draft.set(draft);
    this.editing.emit(draft !== null);
    if (draft) this.revealChosenIcons();
  }
}
