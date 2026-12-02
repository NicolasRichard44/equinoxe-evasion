import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_DATA } from '../../data/site-data';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section
      id="accueil"
      class="relative min-h-screen pt-28 pb-40 lg:pb-48 flex items-center overflow-hidden bg-gradient-to-b from-peach-400 via-peach-200 to-earth-50"
    >
      <!-- Soleil -->
      <div class="absolute left-1/2 lg:left-[62%] top-[22%] -translate-x-1/2 w-72 h-72 lg:w-[30rem] lg:h-[30rem] rounded-full bg-[#fff4e4]/70 blur-2xl"></div>

      <!-- Champs (comme le logo) -->
      <svg class="absolute bottom-0 left-0 w-full h-40 lg:h-56" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 70 C240 20 480 40 720 70 S1200 110 1440 60 V220 H0Z" fill="#e3a35a"/>
        <path d="M0 120 C300 80 560 100 820 130 S1260 150 1440 115 V220 H0Z" fill="#c9773a"/>
        <path d="M0 170 C320 140 640 150 900 175 S1300 185 1440 165 V220 H0Z" fill="#fff6f0"/>
      </svg>

      <div class="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full grid lg:grid-cols-2 gap-12 items-center">
        <!-- Texte -->
        <div class="text-center lg:text-left">
          <p class="font-body text-earth-800 text-xs tracking-[0.4em] uppercase mb-6 animate-[fadeInDown_1s_ease_0.2s_both]">
            Accompagnatrice de tourisme équestre
          </p>
          <h1 class="font-heading text-earth-900 text-5xl sm:text-6xl lg:text-7xl leading-none mb-6 animate-[fadeInDown_1s_ease_0.4s_both]">
            L'aventure<br>
            <em class="italic text-gold-600">à cheval</em>
          </h1>
          <p class="font-body text-earth-800 text-lg sm:text-xl max-w-xl mx-auto lg:mx-0 mb-10 animate-[fadeInUp_1s_ease_0.6s_both]">
            Randonnées, week-ends et stages à cheval depuis Violay, entre monts du Lyonnais et Forez.
            Avec votre cheval ou l'un des miens, à votre rythme et en toute confiance.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-[fadeInUp_1s_ease_0.8s_both]">
            <a
              routerLink="/"
              fragment="activites"
              class="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-earth-900 text-white text-sm tracking-widest uppercase font-body hover:bg-earth-700 transition-all duration-300 hover:gap-5"
            >
              Découvrir les activités
              <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </a>
            <a
              routerLink="/"
              fragment="gite"
              class="inline-flex items-center justify-center gap-3 px-8 py-4 border border-earth-900/40 text-earth-900 text-sm tracking-widest uppercase font-body hover:bg-earth-900 hover:text-white transition-all duration-300"
            >
              Le gîte des Bleuets
            </a>
          </div>
        </div>

        <!-- Photo en arche -->
        <div class="hidden sm:flex justify-center lg:justify-end animate-[fadeIn_1.4s_ease_0.6s_both]">
          <div class="relative">
            <img
              src="images/photos/chloe-nini-plage.jpg"
              alt="Chloé et sa jument Nini au galop sur la plage"
              width="640" height="640"
              class="w-72 h-96 lg:w-[22rem] lg:h-[28rem] object-cover rounded-t-full border-[6px] border-earth-50 shadow-2xl shadow-earth-900/30"
            >
            <span class="absolute -bottom-5 -left-6 bg-earth-900 text-peach-100 font-script text-2xl px-5 py-2 rotate-[-4deg] shadow-lg">
              Nini &amp; Chloé
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- Intro Band -->
    @if (stats.length) {
    <section class="bg-earth-900 py-6">
      <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-around gap-6 text-center">
        @for (stat of stats; track stat.label) {
          <div class="flex flex-col gap-1">
            <span class="font-heading text-3xl text-gold-400">{{ stat.value }}</span>
            <span class="font-body text-xs tracking-widest uppercase text-white/50">{{ stat.label }}</span>
          </div>
        }
      </div>
    </section>
    }
  `,
  styles: [`
    @keyframes fadeInDown {
      from { opacity: 0; transform: translateY(-30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes scrollLine {
      0%, 100% { opacity: 0; transform: scaleY(0); transform-origin: top; }
      50% { opacity: 1; transform: scaleY(1); transform-origin: top; }
    }
  `],
})
export class HeroComponent {
  stats = SITE_DATA.heroStats;
}
