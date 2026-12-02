import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LEGAL_INFO } from '../../data/legal-info';

/** Mise en page commune des pages légales. */
@Component({
  selector: 'app-legal-layout',
  standalone: true,
  imports: [RouterLink],
  template: `
    <main class="bg-warm-white pt-32 pb-24">
      <article class="max-w-3xl mx-auto px-6 lg:px-8">
        <a routerLink="/" class="inline-flex items-center gap-2 font-body text-xs tracking-widest uppercase text-gold-600 hover:text-earth-900 transition-colors mb-10">
          <span aria-hidden="true">←</span> Retour à l'accueil
        </a>
        <h1 class="font-heading text-earth-900 text-4xl sm:text-5xl mb-3">{{ title() }}</h1>
        <p class="font-body text-earth-500 text-sm mb-12">Dernière mise à jour : {{ updated }}</p>

        <div class="prose prose-lg max-w-none font-body
                    prose-headings:font-heading prose-headings:font-normal prose-headings:text-earth-900
                    prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4
                    prose-p:text-earth-700 prose-li:text-earth-700 prose-strong:text-earth-900
                    prose-a:text-gold-600 hover:prose-a:text-earth-900">
          <ng-content />
        </div>
      </article>
    </main>
  `,
})
export class LegalLayoutComponent {
  title = input.required<string>();
  updated = LEGAL_INFO.miseAJour;
}
