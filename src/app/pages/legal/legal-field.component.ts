import { Component, input } from '@angular/core';

/** Affiche une valeur des pages légales, ou un repère « à compléter » si elle manque. */
@Component({
  selector: 'app-legal-field',
  standalone: true,
  // Sur une seule ligne : pas d'espace parasite autour de la valeur dans le texte.
  template: `@if (value(); as v) {<span>{{ v }}</span>} @else {<mark class="bg-peach-200 text-earth-900 px-1.5 py-0.5 not-italic font-semibold">[à compléter : {{ label() }}]</mark>}`,
})
export class LegalFieldComponent {
  value = input<string | null>();
  label = input.required<string>();
}
