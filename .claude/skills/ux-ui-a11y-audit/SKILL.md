---
name: ux-ui-a11y-audit
description: Audit UX, UI et accessibilité de Pomodoro Accessibilité - ce qui est mesuré, ce qui reste à vérifier
---

# Audit UX / UI / accessibilité

Dernier passage mesuré : 2026-12-03, Chromium (Playwright), `develop` au commit `d3b20ca`
(vibration retirée, après le correctif des cibles tactiles `0dd3983`).

## Ce qui est mesuré

Méthode : un spec Playwright temporaire (supprimé après usage), axe-core avec les tags
`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, `best-practice`, thème clair puis sombre.

| Écran | Taille | axe-core | Défilement horizontal | Cibles < 44 px |
|---|---|---|---|---|
| Accueil, clair et sombre | 375×812 | 0 violation | 0 px | 0 |
| Accueil, clair et sombre | 768×1024 | 0 violation | 0 px | 0 |
| Accueil, clair et sombre | 1568×762 | 0 violation | 0 px | 0 |
| Accueil, clair et sombre | 320×640 | 0 violation | 0 px | 0 |
| Réglages, clair | 375×812 | 0 violation | 0 px | 0 |

Suite de non-régression (`npm run test:a11y --workers=1`) : 59 tests, tous passent (3 tests de vibration retirés avec la fonctionnalité).

### Avant / après le correctif `0dd3983`

- **Bouton « Modifier la routine »** : 38×38 px → 44×44 px (`routines-panel.component.css`).
  La marge droite de la carte passe de 46 à 52 px pour garder la place du bouton.
- **Curseurs de durée** (`.duration input`, tous les curseurs de réglage) : 14 px de haut →
  zone de toucher de 44 px, piste de 14 px peinte dans la zone de contenu (`src/theme/controls.css`).
  L'ombre intérieure est retirée : elle suivait le bord de la zone de 44 px.
  Le rendu visuel des curseurs n'a pas été vérifié à l'œil : à regarder sur l'écran de routine.

### Changements depuis `0dd3983`

- **Vibration supprimée** (`d3b20ca`) : plus de réglage ni de motif tactile. La carte « Sourds-aveugles »
  de la page accessibilité est retirée. Le seul canal d'alerte tactile n'existe plus.
- **Bandeau de fin** (`.end-banner`) : passé en position absolue, en haut. Non mesuré à l'écran dans ce passage.

## Ce qui n'est pas mesuré

- Lecteur d'écran réel (VoiceOver, TalkBack, NVDA) : seulement les règles automatiques.
- Rendu sur appareil Android : le widget et le Wake Lock ne sont pas testés ici.
- Contrastes des états de focus et des couleurs de routine, hors les cas couverts par les tests.
- Compatibilité au-delà de Chromium : aucun test Safari ni Firefox.
- Tous les écrans : tutoriel, éditeur de routine, page accessibilité ne sont pas dans cet audit.

## Comment refaire le passage

1. Lancer l'app (`npm start`, port 4200) ou laisser Playwright la démarrer.
2. Pour chaque écran et thème : charger la page, attendre `main`, lancer axe-core, mesurer
   `document.documentElement.scrollWidth - clientWidth`, lister les éléments interactifs
   de moins de 44 px, et sauvegarder une capture.
3. Lancer les tests avec `--workers=1` si on écrit les résultats dans un fichier : avec plusieurs
   workers, chaque process écrase le fichier de l'autre.
