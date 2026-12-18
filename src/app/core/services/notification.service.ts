import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import {
  LocalNotifications,
  LocalNotificationSchema,
} from '@capacitor/local-notifications';
import { ElectronNotifications, electronApi } from '../helpers/electron';
import {
  SOUND_FILES,
  SOUND_PATTERNS,
  SoundId,
  renderWav,
} from '../helpers/sound-patterns';
import type { Alert, ChannelNames } from '../models/alert.model';

const QUIET_CHANNEL = 'quiet';
const SILENT_FILE = 'silence.wav';

/**
 * Version des canaux Android. Un canal est **immuable** : son son est fixé à sa création et
 * ne change plus jamais - le recréer ne le corrige pas. Un canal né alors que le WAV manquait
 * dans `res/raw` (build fait avant `make sounds`) reste donc muet pour toujours, sur cette
 * installation. Incrémenter cette version crée de nouveaux canaux, qui portent le son ;
 * les précédents sont supprimés pour ne pas encombrer les réglages du téléphone.
 */
const CHANNEL_VERSION = 2;

function channelBase(sound: SoundId): string {
  return SOUND_FILES[sound].replace('.wav', '');
}

function channelId(sound: SoundId): string {
  return `${channelBase(sound)}_v${CHANNEL_VERSION}`;
}

/**
 * Notifications locales programmées quand l'app passe en arrière-plan,
 * pour être alerté même téléphone verrouillé (le JavaScript y est suspendu).
 * Chaque alerte joue le même son que dans l'app : un canal par son, fichiers dans res/raw
 * (`make sounds`).
 * Sans effet dans le navigateur.
 */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly platform = Capacitor.getPlatform();
  /** Pont vers le process principal d'Electron (macOS), `null` ailleurs. */
  private readonly electron: ElectronNotifications | null =
    electronApi()?.notifications ?? null;
  /** Faux dans le navigateur : il n'y a alors aucune notification à programmer. */
  readonly available = Capacitor.isNativePlatform() || this.electron !== null;
  /** Navigateur (PWA) : l'API Notification est là, et l'app peut notifier pendant qu'elle tourne. */
  private readonly web = !this.available && typeof Notification !== 'undefined';
  private permission: Promise<boolean> | null = null;
  /** Faux si les sons n'ont pas pu être installés : une notification sonore serait muette. */
  private soundsInstalled = true;
  private ready: Promise<void> | null = null;
  /**
   * Programmer et annuler s'exécutent l'un après l'autre : sinon, un aller-retour rapide
   * laisse l'annulation passer avant la programmation.
   */
  private queue: Promise<void> = Promise.resolve();

  /** Prépare les canaux de notification (Android). À appeler une fois au démarrage. */
  setup(channelNames: ChannelNames): Promise<void> {
    if (!this.available) return Promise.resolve();
    if (this.electron) return Promise.resolve();
    this.ready ??= this.createAndroidChannels(channelNames).catch((err) => {
      // Sans son installé, la notification arrivera muette : autant le savoir ici, et le dire
      // à qui demande un test, plutôt que de lui laisser croire que l'appareil est en cause.
      this.soundsInstalled = false;
      console.warn('[notifications] sons non installés', err);
    });
    return this.ready;
  }

  /** Demande l'autorisation (une seule fois), à appeler depuis un geste utilisateur. */
  ensurePermission(): Promise<boolean> {
    if (this.web) return this.ensureWebPermission();
    if (!this.available) return Promise.resolve(false);
    // Electron n'a pas de demande d'autorisation : macOS la gère dans les Réglages système
    if (this.electron) return Promise.resolve(true);
    this.permission ??= LocalNotifications.requestPermissions()
      .then((p) => p.display === 'granted')
      .catch(() => false);
    return this.permission;
  }

  private ensureWebPermission(): Promise<boolean> {
    if (Notification.permission === 'granted') return Promise.resolve(true);
    if (Notification.permission === 'denied') return Promise.resolve(false);
    // Appelée depuis le clic sur Démarrer : le navigateur accepte la demande
    return Notification.requestPermission().then(
      (p) => p === 'granted',
      () => false,
    );
  }

  /**
   * Navigateur : notifie la fin d'un cycle, seulement si la page n'est pas au premier plan
   * (l'utilisateur voit déjà le décompte sinon). Sur iOS, la page gelée ne peut notifier
   * qu'à l'ouverture de l'app : c'est la limite du niveau « app ouverte ».
   */
  async notifyWeb(title: string, body: string): Promise<void> {
    if (!this.web || Notification.permission !== 'granted' || !document.hidden)
      return;
    const options: NotificationOptions = {
      body,
      icon: new URL('icons/icon-192x192.png', document.baseURI).href,
      tag: 'pomodoro-end',
    };
    try {
      // Avec le service worker, la notification survit à la fermeture de l'onglet et s'affiche
      // sur Android ; sans lui (dev), on passe par l'API directe.
      const registration =
        'serviceWorker' in navigator
          ? await navigator.serviceWorker.getRegistration()
          : undefined;
      if (registration) await registration.showNotification(title, options);
      else new Notification(title, options);
    } catch (err) {
      console.warn('[notifications] notification web impossible', err);
    }
  }

  schedule(alerts: Alert[], withSound: boolean): Promise<void> {
    return this.enqueue(() => this.doSchedule(alerts, withSound));
  }

  cancelAll(): Promise<void> {
    return this.enqueue(() => this.cancelPending());
  }

  private enqueue<T>(task: () => Promise<T>): Promise<T> {
    const run = this.queue.then(task);
    this.queue = run.then(
      () => {},
      () => {},
    );
    return run;
  }

  private async doSchedule(alerts: Alert[], withSound: boolean): Promise<void> {
    if (this.electron) return this.electron.schedule(alerts, withSound);
    if (!this.available || !(await this.ensurePermission())) return;
    await this.ready;
    await this.cancelPending();

    const now = Date.now();
    const notifications: LocalNotificationSchema[] = alerts
      .filter((a) => a.at > now)
      .map((a) => ({
        id: a.id,
        title: a.title,
        body: a.body,
        schedule: { at: new Date(a.at), allowWhileIdle: true },
        sound: withSound ? SOUND_FILES[a.sound] : SILENT_FILE,
        channelId: withSound ? channelId(a.sound) : QUIET_CHANNEL,
      }));

    if (notifications.length) {
      await LocalNotifications.schedule({ notifications }).catch(() => {});
    }
  }

  private async cancelPending(): Promise<void> {
    if (!this.available) return;
    // Electron ne garde qu'un jeu d'alertes de session, remplacé à chaque programmation
    if (this.electron) return this.electron.cancelAll();
    try {
      const { notifications } = await LocalNotifications.getPending();
      if (notifications.length) {
        await LocalNotifications.cancel({
          notifications: notifications.map((n) => ({ id: n.id })),
        });
      }
    } catch {
      // plugin indisponible : rien à annuler
    }
  }

  /** Android 8+ : le son est porté par le canal, un canal par son. */
  private async createAndroidChannels(names: ChannelNames): Promise<void> {
    await this.deleteLegacyChannels();
    for (const id of Object.keys(SOUND_FILES) as SoundId[]) {
      await LocalNotifications.createChannel({
        id: channelId(id),
        name: names[id],
        sound: SOUND_FILES[id],
        importance: 4,
      });
    }
    // Son coupé dans l'app : notification visible mais silencieuse
    await LocalNotifications.createChannel({
      id: QUIET_CHANNEL,
      name: names.quiet,
      importance: 2,
    });
  }

  /**
   * Efface les canaux des versions précédentes. Ils ne servent plus, et surtout ils traînent
   * dans les réglages du téléphone, où l'utilisateur verrait deux fois les mêmes intitulés.
   */
  private async deleteLegacyChannels(): Promise<void> {
    const ids: string[] = [];
    for (const id of Object.keys(SOUND_FILES) as SoundId[]) {
      // La toute première version n'avait pas de suffixe.
      ids.push(channelBase(id));
      for (let v = 1; v < CHANNEL_VERSION; v++)
        ids.push(`${channelBase(id)}_v${v}`);
    }
    for (const id of ids) {
      await LocalNotifications.deleteChannel({ id }).catch(() => {});
    }
  }
}
