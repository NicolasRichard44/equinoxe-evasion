import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/directives/reveal.directive';

/**
 * Présentation de Chloé, Alexis et des chevaux.
 * Rédigé d'après les publications Instagram et l'annonce Airbnb : à faire valider.
 */
@Component({
  selector: 'app-presentation',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section id="presentation" class="py-28 bg-cream overflow-hidden">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <!-- Photo -->
          <div class="relative max-w-md mx-auto lg:mx-0" appReveal direction="left">
            <div class="absolute -inset-4 rounded-t-full bg-peach-300/60 -rotate-3"></div>
            <img
              src="images/photos/chloe-nini-plage.jpg"
              alt="Chloé et sa jument Nini sur la plage"
              width="640" height="640" loading="lazy"
              class="relative w-full aspect-[4/5] object-cover rounded-t-full border-[6px] border-warm-white shadow-xl shadow-earth-900/20"
            >
          </div>

          <!-- Texte -->
          <div appReveal direction="right">
            <p class="font-body text-gold-600 text-xs tracking-[0.5em] uppercase mb-4">Qui sommes-nous</p>
            <h2 class="font-heading text-earth-900 text-4xl sm:text-5xl font-light mb-8">
              Bienvenue chez <em class="italic text-gold-600">nous</em>
            </h2>

            <div class="space-y-5 font-body text-earth-700 text-lg leading-relaxed">
              <p>
                Je m'appelle <strong class="text-earth-900">Chloé</strong>, accompagnatrice de tourisme équestre diplômée
                depuis 2024. Cavalière d'extérieur depuis toujours, j'ai quitté le monde de la recherche pour vivre de ma
                passion : parcourir les chemins à cheval.
              </p>
              <p>
                Avec <strong class="text-earth-900">Alexis</strong>, nous vous accueillons dans notre ancienne ferme de
                Violay, entre monts du Lyonnais et Forez, au gîte des Bleuets. Partage, harmonie, passion et aventure :
                ce sont les valeurs de chaque sortie, dans le respect des chevaux, avec douceur et bienveillance.
              </p>
            </div>

            <!-- Les chevaux -->
            <div class="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              @for (horse of horses; track horse.name) {
                <div class="bg-warm-white border border-earth-200 p-5">
                  <p class="font-script text-3xl text-gold-600 leading-none mb-2">{{ horse.name }}</p>
                  <p class="font-body text-earth-600 text-sm leading-relaxed">{{ horse.text }}</p>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class PresentationComponent {
  horses = [
    {
      name: 'Nini',
      text: "Ma première jument, douce et très confortable. Une vraie maîtresse d'école qui met ses cavaliers en confiance.",
    },
    {
      name: 'Yakari',
      text: "Petit hongre volontaire et courageux, au pas énergique : il passe partout et devient un super cheval guide.",
    },
  ];
}
