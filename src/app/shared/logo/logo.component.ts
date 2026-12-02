import { Component, input } from '@angular/core';

let nextId = 0;

/**
 * Logo du site : médaillon « soleil couchant sur les champs » + nom au pinceau,
 * inspiré du logo Instagram. À remplacer par le fichier du logo officiel dès qu'il est disponible.
 */
@Component({
  selector: 'app-logo',
  standalone: true,
  template: `
    <span class="flex items-center gap-3">
      <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 64 64" aria-hidden="true" class="shrink-0">
        <defs>
          <linearGradient [attr.id]="uid + '-sky'" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#f2a585"/>
            <stop offset="1" stop-color="#fcd9c6"/>
          </linearGradient>
          <clipPath [attr.id]="uid + '-disc'"><circle cx="32" cy="32" r="28"/></clipPath>
        </defs>
        <g [attr.clip-path]="'url(#' + uid + '-disc)'">
          <rect width="64" height="64" [attr.fill]="'url(#' + uid + '-sky)'"/>
          <circle cx="40" cy="31" r="8" fill="#fff4e4"/>
          <path d="M0 36 Q16 30 32 35 T64 33 V64 H0Z" fill="#c9773a"/>
          <path d="M0 42 Q20 37 36 42 T64 41 V64 H0Z" fill="#e3a35a"/>
          <path d="M0 50 Q22 45 40 50 T64 49 V64 H0Z" fill="#b0601f"/>
          <path d="M30 64 C33 56 38 50 46 43 L48 44 C42 50 38 56 36 64Z" fill="#fde8dc" opacity=".8"/>
        </g>
        <circle cx="32" cy="32" r="28.5" fill="none" [attr.stroke]="light() ? '#fcd9c6' : '#3a2417'" stroke-width="3"/>
      </svg>
      <span class="flex flex-col leading-none">
        <span class="font-script text-[1.9rem]" [class]="light() ? 'text-white' : 'text-earth-900'">Equi'Noxe</span>
        <span class="font-body text-[0.65rem] tracking-[0.45em] uppercase mt-0.5"
          [class]="light() ? 'text-peach-200/80' : 'text-earth-600'">évasion</span>
      </span>
    </span>
  `,
})
export class LogoComponent {
  /** Texte clair, pour les fonds sombres. */
  light = input(true);
  size = input(44);
  /** Identifiants SVG uniques : le logo apparaît plusieurs fois sur la page. */
  readonly uid = `logo-${nextId++}`;
}
