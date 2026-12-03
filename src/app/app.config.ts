import { ApplicationConfig, inject, provideAppInitializer } from '@angular/core';
import { provideRouter, withHashLocation, withInMemoryScrolling } from '@angular/router';
import { I18nService } from './core/i18n/i18n.service';
import { appRoutes } from './app.routes';

// En file:// (app Electron), les URL en chemin ne se rechargent pas : on passe en hash
const isFileProtocol = typeof window !== 'undefined' && window.location.protocol === 'file:';

export const appConfig: ApplicationConfig = {
  providers: [
    // Le dictionnaire de la langue de départ est chargé avant le premier rendu.
    provideAppInitializer(() => inject(I18nService).ready),
    provideRouter(
      appRoutes,
      withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
      ...(isFileProtocol ? [withHashLocation()] : []),
    )
  ]
};
