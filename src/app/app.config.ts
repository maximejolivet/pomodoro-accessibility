import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  isDevMode,
} from '@angular/core';
import {
  provideRouter,
  withHashLocation,
  withInMemoryScrolling,
} from '@angular/router';
import { provideServiceWorker } from '@angular/service-worker';
import { Capacitor } from '@capacitor/core';
import { I18nService } from './core/i18n/i18n.service';
import { appRoutes } from './app.routes';

// En file:// (app Electron), les URL en chemin ne se rechargent pas : on passe en hash
const isFileProtocol =
  typeof window !== 'undefined' && window.location.protocol === 'file:';

// Le service worker sert la PWA dans le navigateur. Dans l'app Android (Capacitor), le
// contenu est déjà embarqué dans l'APK : un cache en plus ferait voir l'ancienne version
// après une mise à jour de l'APK. Donc il reste désactivé en dev et sur mobile natif.
const serviceWorkerEnabled = !isDevMode() && !Capacitor.isNativePlatform();

export const appConfig: ApplicationConfig = {
  providers: [
    // Le dictionnaire de la langue de départ est chargé avant le premier rendu.
    provideAppInitializer(() => inject(I18nService).ready),
    provideRouter(
      appRoutes,
      withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
      ...(isFileProtocol ? [withHashLocation()] : []),
    ),
    provideServiceWorker('ngsw-worker.js', {
      enabled: serviceWorkerEnabled,
      registrationStrategy: 'registerWhenStable:30000',
    }),
  ],
};
