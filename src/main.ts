import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

/**
 * Durée minimale d'affichage du logo de chargement, en ms. L'interface n'apparaît qu'une
 * fois ce délai écoulé, même si l'app est prête plus tôt : évite le clignotement d'un
 * démarrage trop rapide.
 */
const SPLASH_MIN_MS = 3000;

const started = performance.now();

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err))
  .finally(() => {
    const remaining = Math.max(
      0,
      SPLASH_MIN_MS - (performance.now() - started),
    );
    setTimeout(() => {
      document.documentElement.classList.remove('booting');
      const boot = document.getElementById('boot');
      if (boot) boot.remove();
    }, remaining);
  });
