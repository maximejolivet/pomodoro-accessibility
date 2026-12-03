import { Capacitor } from '@capacitor/core';

/**
 * Ce que la plateforme sait faire, pour n'afficher que les réglages qui marchent.
 *
 * - Vibration : l'app Android (plugin natif), ou un navigateur tactile qui expose
 *   `navigator.vibrate`. Ordinateur, iOS et Electron n'ont pas de vibration.
 */
export function canVibrate(): boolean {
  if (Capacitor.isNativePlatform()) return Capacitor.getPlatform() === 'android';
  return (
    typeof navigator !== 'undefined' &&
    typeof navigator.vibrate === 'function' &&
    navigator.maxTouchPoints > 0
  );
}
