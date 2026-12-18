import { Component, input } from '@angular/core';
import type { Lang } from '../../../core/i18n/i18n.model';

/**
 * Drapeau d'une langue, en SVG : les emoji drapeaux s'affichent en lettres (« FR ») sous
 * Windows. Décoratif : le nom de la langue est toujours écrit à côté.
 *
 * L'arabe n'a pas de drapeau propre : c'est celui de l'Arabie saoudite, le plus répandu
 * dans les interfaces.
 */
@Component({
  selector: 'app-flag',
  standalone: true,
  template: `
    <svg
      class="flag"
      viewBox="0 0 30 20"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      @switch (code()) {
        @case ('fr') {
          <rect width="10" height="20" fill="#002395" />
          <rect x="10" width="10" height="20" fill="#ffffff" />
          <rect x="20" width="10" height="20" fill="#ed2939" />
        }
        @case ('en') {
          <rect width="30" height="20" fill="#012169" />
          <path d="M0 0L30 20M30 0L0 20" stroke="#ffffff" stroke-width="4" />
          <path d="M0 0L30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.4" />
          <path d="M15 0V20M0 10H30" stroke="#ffffff" stroke-width="6" />
          <path d="M15 0V20M0 10H30" stroke="#c8102e" stroke-width="3.6" />
        }
        @case ('es') {
          <rect width="30" height="20" fill="#aa151b" />
          <rect y="5" width="30" height="10" fill="#f1bf00" />
        }
        @case ('de') {
          <rect width="30" height="6.67" fill="#000000" />
          <rect y="6.67" width="30" height="6.67" fill="#dd0000" />
          <rect y="13.33" width="30" height="6.67" fill="#ffce00" />
        }
        @case ('it') {
          <rect width="10" height="20" fill="#009246" />
          <rect x="10" width="10" height="20" fill="#ffffff" />
          <rect x="20" width="10" height="20" fill="#ce2b37" />
        }
        @case ('pt') {
          <rect width="12" height="20" fill="#006600" />
          <rect x="12" width="18" height="20" fill="#ff0000" />
          <circle cx="12" cy="10" r="4.2" fill="#ffcc00" />
        }
        @case ('ar') {
          <rect width="30" height="20" fill="#006c35" />
          <rect x="7" y="13" width="16" height="1.6" fill="#ffffff" />
        }
        @case ('ja') {
          <rect width="30" height="20" fill="#ffffff" />
          <circle cx="15" cy="10" r="6" fill="#bc002d" />
        }
      }
    </svg>
  `,
  styles: [
    `
      :host {
        display: inline-block;
        flex: none;
        line-height: 0;
      }
      .flag {
        display: block;
        width: 22px;
        height: 15px;
        border-radius: 2px;
        box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.18);
      }
    `,
  ],
})
export class FlagComponent {
  readonly code = input.required<Lang>();
}
