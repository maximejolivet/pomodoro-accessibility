---
name: ux-ui-a11y-audit
description: Audit UX, UI et accessibilité de Pomodoro Accessibilité - ce qui est mesuré, ce qui reste à vérifier
---

# Audit UX / UI / accessibilité

Dernier passage mesuré : 2026-12-03, Chromium (Playwright), `develop` à `2e42f9c`.

## Ce qui est mesuré

Méthode : un spec Playwright temporaire (supprimé après usage), axe-core avec les tags
`wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`, thème clair puis sombre.

| Écran | Taille | axe-core | Défilement horizontal | Cibles < 44 px |
|---|---|---|---|---|
| Accueil, clair et sombre | 375×812 | 0 violation | 0 px | 0 |
| Accueil, clair et sombre | 768×1024 | 0 violation | 0 px | 0 |
| Accueil, clair et sombre | 1568×762 | 0 violation | 0 px | 0 |
| Réglages | 375×812 | 0 violation | - | 2 |
| Accueil | 320×640 | - | 0 px | - |

Suite de non-régression (`npm run test:a11y`) : 62 tests, tous passent.

## Points à corriger

- **Bouton « Modifier la routine »** : 38×38 px. Passe le seuil WCAG 2.2 (24 px), pas notre seuil de 44 px.
- **Champ de type `input` dans les réglages** : 343×14 px. Probablement un curseur : sous les 24 px de WCAG 2.5.8 si la zone de frappe est réellement cette hauteur. À vérifier sur le composant.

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
