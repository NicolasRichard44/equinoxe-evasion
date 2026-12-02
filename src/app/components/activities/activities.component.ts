import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/directives/reveal.directive';

interface Activity {
  title: string;
  description: string;
  duration: string;
  level: string;
  image: string;
  tag: string;
}

@Component({
  selector: 'app-activities',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section id="activites" class="py-28 bg-warm-white">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">

        <!-- Section Header -->
        <div class="text-center mb-20" appReveal>
          <p class="font-body text-gold-600 text-xs tracking-[0.5em] uppercase mb-4">
            Ce que je propose
          </p>
          <h2 class="font-heading text-earth-900 text-4xl sm:text-5xl lg:text-6xl font-light mb-6">
            Les <em class="italic text-gold-600">aventures</em>
          </h2>
          <p class="font-body text-earth-600 text-lg max-w-2xl mx-auto font-light">
            Des randonnées en petit groupe, avec votre cheval ou l'un des miens, dans le respect des équidés et avec bienveillance. Les dates sont annoncées sur Instagram, et je propose aussi des sorties à la demande.
          </p>
          <div class="w-16 h-px bg-gold-400 mx-auto mt-8"></div>
        </div>

        <!-- Activities Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          @for (activity of activities; track activity.title; let i = $index) {
            <article
              appReveal
              [delay]="i * 100"
              class="group relative bg-white overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-earth-900/10 transition-all duration-500 hover:-translate-y-2"
            >
              <!-- Image -->
              <div class="relative h-72 overflow-hidden">
                <img
                  [src]="activity.image"
                  [alt]="activity.title"
                  loading="lazy"
                  class="w-full h-full object-cover object-[center_30%] transition-transform duration-700 group-hover:scale-110"
                >
                <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <!-- Tag -->
                <span class="absolute top-4 left-4 bg-gold-600 text-white text-xs px-3 py-1 tracking-widest uppercase font-body">
                  {{ activity.tag }}
                </span>
              </div>

              <!-- Content -->
              <div class="p-8">
                <h3 class="font-heading text-earth-900 text-2xl mb-3">
                  {{ activity.title }}
                </h3>
                <p class="font-body text-earth-600 text-sm leading-relaxed mb-6">
                  {{ activity.description }}
                </p>
                <div class="flex items-center gap-6 mb-6 pt-4 border-t border-earth-100">
                  <div class="flex items-center gap-2">
                    <svg class="w-4 h-4 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    <span class="font-body text-xs text-earth-600 tracking-wide">{{ activity.duration }}</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <svg class="w-4 h-4 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                    </svg>
                    <span class="font-body text-xs text-earth-600 tracking-wide">{{ activity.level }}</span>
                  </div>
                </div>
                <a
                  href="#contact"
                  class="group/btn inline-flex items-center gap-2 text-sm text-earth-700 font-body tracking-widest uppercase hover:text-gold-600 transition-colors duration-300"
                >
                  En savoir plus
                  <svg class="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </a>
              </div>
            </article>
          }
        </div>
      </div>

      <!-- Nature Banner -->
      <div class="mt-28 relative py-32 bg-earth-900 overflow-hidden">
        <svg class="absolute bottom-0 left-0 w-full h-32 opacity-40" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 60 C300 20 560 40 820 70 S1260 90 1440 50 V160 H0Z" fill="#b0601f"/>
          <path d="M0 110 C320 80 640 95 900 120 S1300 130 1440 105 V160 H0Z" fill="#6a3e25"/>
        </svg>
        <div class="relative z-10 max-w-4xl mx-auto px-6 text-center" appReveal>
          <p class="font-body text-gold-400 text-xs tracking-[0.5em] uppercase mb-6">Ma philosophie</p>
          <blockquote class="font-heading text-white text-3xl sm:text-4xl lg:text-5xl font-light italic leading-relaxed">
            « Ma passion est très simple :<br> parcourir les chemins à cheval. »
          </blockquote>
          <p class="font-body text-white/60 mt-6 tracking-widest uppercase text-sm">— Chloé</p>
        </div>
      </div>
    </section>
  `,
})
export class ActivitiesComponent {
  // D'après les publications Instagram : à faire valider par Chloé.
  activities: Activity[] = [
    {
      title: 'Balades et randonnées accompagnées',
      description: "Une demi-journée ou une journée sur les chemins autour de Violay, avec votre cheval ou l'un des miens. Sorties à la demande, seul, entre amis ou en famille.",
      duration: 'Demi-journée ou journée',
      level: 'Selon votre niveau',
      image: 'images/photos/balade-foret.jpg',
      tag: 'À la demande',
    },
    {
      title: 'Randonnée mountain trail',
      description: "Deux jours de randonnée depuis Violay : passage par la tour Matagrin (1 004 m, vue à 360°), parcours de mountain trail et pause au bord d'un étang. Nuit au gîte, chevaux en paddock.",
      duration: '2 jours',
      level: 'Petit groupe',
      image: 'images/photos/rando-chemin.jpg',
      tag: 'Week-end',
    },
    {
      title: 'Week-ends randonnée en itinérance',
      description: "Des parcours roulants et de jolis points de vue, une soirée conviviale avec dégustation de produits régionaux et une nuit dans un gîte de charme, comme en Charolais.",
      duration: '2 jours',
      level: 'À l’aise aux 3 allures',
      image: 'images/photos/chloe-nini-pre.jpg',
      tag: 'Itinérance',
    },
    {
      title: 'Stage : randonner en autonomie',
      description: "Deux jours pour partir sereinement avec son cheval : sécurité, préparation physique du cheval, lecture de carte, préparation de l'itinéraire et choix du matériel. Venez avec votre cheval, nuit possible au gîte.",
      duration: '2 jours',
      level: 'Pour oser partir',
      image: 'images/photos/complicite-pre.jpg',
      tag: 'Formation',
    },
  ];
}
