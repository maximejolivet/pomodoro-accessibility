import type { I18nKey } from '../i18n/i18n.model';
import type { PresetKind } from './preset.model';

/**
 * Étape d'une routine : un mode (nom, durée, couleur, nature) auquel s'ajoute un
 * pictogramme. C'est lui qui porte l'information pour qui ne lit pas - enfant,
 * personne dyslexique, personne avec une déficience intellectuelle - là où le nom
 * reste le libellé lu par les lecteurs d'écran.
 *
 * La forme est volontairement celle d'un `Preset` : une étape se démarre, s'affiche
 * et s'enregistre dans l'historique exactement comme un mode.
 */
export interface RoutineStep {
  id: string;
  /** Nom saisi ; vide pour une étape livrée avec l'app (nom traduit via `nameKey`). */
  name: string;
  nameKey?: I18nKey;
  icon: string;
  seconds: number;
  color: string;
  /** `focus` compte dans le temps de focus du jour ; `break` non (RG-10). */
  kind: PresetKind;
}

/**
 * Suite ordonnée d'étapes qui s'enchaînent d'elles-mêmes : l'équivalent numérique de
 * l'emploi du temps visuel en bandes plastifiées utilisé en orthophonie, en IME et à
 * l'école. Le minuteur dit *combien de temps il reste* ; la routine dit *ce qui vient
 * après*, qui est l'autre moitié du problème des transitions.
 */
export interface Routine {
  id: string;
  name: string;
  nameKey?: I18nKey;
  icon: string;
  steps: RoutineStep[];
  /**
   * Nombre de fois que la suite d'étapes est jouée. Absent ou 1 : elle se joue une fois.
   *
   * C'est ce qui sépare une routine du matin d'un entraînement : « 20 s d'effort, 10 s de
   * repos » n'a de sens que répété huit fois, et vingt étapes dans la bande seraient
   * illisibles là où deux étapes et un nombre de tours se lisent d'un coup.
   */
  rounds?: number;
  /**
   * Routine d'entraînement : tant qu'elle est chargée, la couleur de l'étape en cours
   * irrigue toute la page - rouge à l'effort, vert au repos. On sait où l'on en est d'un
   * coup d'œil, de loin, le téléphone posé par terre.
   *
   * Porté par la routine et non par un réglage : une séance s'arme et se quitte, alors
   * qu'un réglage global se rallume et s'oublie.
   */
  workout?: boolean;
}

/** Durée d'un tour de routine, en secondes. */
export function routineSeconds(routine: Routine): number {
  return routine.steps.reduce((total, step) => total + step.seconds, 0);
}

/** Tours d'une routine : 1 quand rien n'est réglé. La valeur est bornée à l'écriture. */
export function routineRounds(routine: Routine): number {
  return routine.rounds ?? 1;
}

/** Durée de la routine entière, tours compris. */
export function routineTotalSeconds(routine: Routine): number {
  return routineSeconds(routine) * routineRounds(routine);
}
