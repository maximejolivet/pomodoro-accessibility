import { Injectable } from '@angular/core';
import { KeepAwake } from '@capacitor-community/keep-awake';

/** Garde l'écran allumé pendant le décompte (Wake Lock sur le web, API native sur mobile). */
@Injectable({ providedIn: 'root' })
export class KeepAwakeService {
  /** Ce qu'on veut : le dernier appel à `set` gagne. */
  private wanted = false;
  /** Ce qui a été envoyé à la plateforme. */
  private applied = false;
  /**
   * Les appels à la plateforme sont sérialisés : sans cela, un `set(true)` suivi aussitôt
   * d'un `set(false)` peut voir son `keepAwake()` terminer après le `allowSleep()`, et
   * le Wake Lock reste actif avec l'écran qui ne s'éteint plus.
   */
  private queue: Promise<void> = Promise.resolve();

  set(on: boolean): Promise<void> {
    this.wanted = on;
    this.queue = this.queue.then(() => this.apply());
    return this.queue;
  }

  private async apply(): Promise<void> {
    const on = this.wanted;
    if (on === this.applied) return;
    this.applied = on;
    try {
      const { isSupported } = await KeepAwake.isSupported();
      if (!isSupported) return;
      await (on ? KeepAwake.keepAwake() : KeepAwake.allowSleep());
    } catch {
      // non supporté (navigateur ancien, onglet caché) : sans conséquence
    }
  }

  /** Le Wake Lock du navigateur est relâché quand l'onglet est caché : on le redemande au retour. */
  refresh(): void {
    if (!this.wanted) return;
    this.applied = false;
    void this.set(true);
  }
}
