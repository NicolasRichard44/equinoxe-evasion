import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/directives/reveal.directive';

/** Lien de l'annonce, sans les paramètres de suivi du lien partagé sur Instagram. */
const AIRBNB_URL = 'https://www.airbnb.fr/rooms/1682432499590783645';

/** Gîte des Bleuets : informations reprises de l'annonce Airbnb (décembre 2026). */
@Component({
  selector: 'app-gite',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section id="gite" class="py-28 bg-warm-white">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">

        <div class="text-center mb-16" appReveal>
          <p class="font-body text-gold-600 text-xs tracking-[0.5em] uppercase mb-4">Hébergement à Violay</p>
          <h2 class="font-heading text-earth-900 text-4xl sm:text-5xl lg:text-6xl font-light mb-6">
            Le gîte des <em class="italic text-lagoon-600">Bleuets</em>
          </h2>
          <p class="font-body text-earth-600 text-lg max-w-2xl mx-auto font-light">
            Votre petit cocon nature : un appartement entièrement rénové dans notre ancienne ferme,
            entouré d'un hectare de prairies où vivent nos chevaux.
          </p>
          <div class="w-16 h-px bg-gold-400 mx-auto mt-8"></div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

          <!-- Photo + note -->
          <div class="lg:col-span-2 relative" appReveal direction="left">
            <img
              src="images/photos/yakari.jpg"
              alt="Yakari, cheval pie, au pré près du gîte"
              width="361" height="640" loading="lazy"
              class="w-full max-w-sm mx-auto aspect-[3/4] object-cover shadow-xl shadow-earth-900/15"
            >
            <a [href]="airbnbUrl" target="_blank" rel="noopener noreferrer"
              class="absolute -bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:-right-2 lg:right-0 bg-earth-900 text-white px-6 py-4 shadow-lg text-center hover:bg-earth-800 transition-colors">
              <span class="block font-heading text-3xl text-gold-300">4,97<span class="text-base text-white/60"> / 5</span></span>
              <span class="block font-body text-[0.65rem] tracking-widest uppercase text-white/70 mt-1">Coup de cœur voyageurs Airbnb</span>
            </a>
          </div>

          <!-- Infos -->
          <div class="lg:col-span-3 mt-10 lg:mt-0" appReveal direction="right">
            <ul class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
              @for (fact of facts; track fact.label) {
                <li class="bg-peach-100 border border-peach-200 p-4 text-center">
                  <span class="block text-2xl mb-1" aria-hidden="true">{{ fact.icon }}</span>
                  <span class="block font-body text-earth-800 text-sm">{{ fact.label }}</span>
                </li>
              }
            </ul>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
              <div>
                <h3 class="font-heading text-earth-900 text-xl mb-4">Le logement</h3>
                <ul class="space-y-2 font-body text-earth-600 text-sm leading-relaxed">
                  @for (item of logement; track item) {
                    <li class="flex gap-2"><span class="text-gold-600">—</span>{{ item }}</li>
                  }
                </ul>
              </div>
              <div>
                <h3 class="font-heading text-earth-900 text-xl mb-4">Cavaliers et animaux</h3>
                <ul class="space-y-2 font-body text-earth-600 text-sm leading-relaxed">
                  @for (item of accueil; track item) {
                    <li class="flex gap-2"><span class="text-gold-600">—</span>{{ item }}</li>
                  }
                </ul>
              </div>
            </div>

            <p class="font-body text-earth-600 text-sm leading-relaxed mb-8">
              <strong class="text-earth-800">Autour du gîte :</strong> randonnées à pied et à cheval, VTT, accrobranche,
              espace détente spa, restaurants et épicerie.
            </p>

            <a [href]="airbnbUrl" target="_blank" rel="noopener noreferrer"
              class="group inline-flex items-center gap-3 px-8 py-4 bg-earth-900 text-white text-sm tracking-widest uppercase font-body hover:bg-earth-700 transition-all duration-300 hover:gap-5">
              Réserver sur Airbnb
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class GiteComponent {
  airbnbUrl = AIRBNB_URL;

  facts = [
    { icon: '👥', label: '4 voyageurs' },
    { icon: '🛏️', label: '1 chambre' },
    { icon: '🛋️', label: '2 couchages' },
    { icon: '🌿', label: 'Jardin privatif' },
  ];

  logement = [
    'Chambre avec lit double (140 × 190) et petit bureau',
    'Pièce de vie avec canapé-lit très confortable (140 × 200)',
    'Cuisine équipée : plaques, micro-ondes, machine à café',
    "Salle de bain avec grande douche à l'italienne",
    'Entrée indépendante, wifi et parking gratuit',
    'À l’étage, 4 marches : non accessible PMR',
  ];

  accueil = [
    'Accueil de cavaliers avec hébergement des chevaux en paddock',
    'Animaux bienvenus (hors canapé et lits)',
    'Chiens qui aboient beaucoup non acceptés',
    'Ambiance calme, au milieu des prairies',
  ];
}
