import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_DATA } from '../../data/site-data';
import { isSectionVisible } from '../../data/sections';
import { LogoComponent } from '../../shared/logo/logo.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, LogoComponent],
  template: `
    <footer class="bg-earth-900 text-white">

      <!-- Main Footer -->
      <div class="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

          <!-- Brand -->
          <div class="lg:col-span-1">
            <div class="mb-6">
              <app-logo [size]="52" />
            </div>
            <p class="font-body text-white/50 text-sm leading-relaxed mb-8">
              Accompagnatrice de tourisme équestre indépendante : randonnées, séjours et stages pour vivre l'aventure à cheval.
            </p>
            <!-- Social Links -->
            @if (socials.length) {
            <div class="flex gap-4">
              @for (social of socials; track social.name) {
                <a
                  [href]="social.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  [attr.aria-label]="social.name"
                  class="w-9 h-9 border border-white/20 flex items-center justify-center text-white/50 hover:text-gold-400 hover:border-gold-400 transition-all duration-300"
                >
                  <span class="text-sm">{{ social.icon }}</span>
                </a>
              }
            </div>
            }
          </div>

          <!-- Navigation -->
          <div>
            <h4 class="font-body text-xs tracking-widest uppercase text-gold-400 mb-6">Navigation</h4>
            <ul class="space-y-3">
              @for (link of navLinks; track link.label) {
                <li>
                  <a
                    [routerLink]="link.route"
                    [fragment]="link.fragment"
                    (click)="!link.fragment && scrollToTop()"
                    class="font-body text-white/50 text-sm hover:text-white transition-colors duration-300"
                  >
                    {{ link.label }}
                  </a>
                </li>
              }
            </ul>
          </div>

          <!-- Activities -->
          <div>
            <h4 class="font-body text-xs tracking-widest uppercase text-gold-400 mb-6">Activités</h4>
            <ul class="space-y-3">
              @for (activity of activityLinks; track activity) {
                <li>
                  <span class="font-body text-white/50 text-sm">{{ activity }}</span>
                </li>
              }
            </ul>
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-white/10">
        <div class="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p class="font-body text-white/30 text-xs text-center md:text-left">
            © 2026 Équinoxe Évasion. Tous droits réservés.
          </p>
          <div class="flex gap-6">
            @for (legal of legalLinks; track legal.label) {
              <a
                [routerLink]="legal.route"
                class="font-body text-white/30 text-xs hover:text-white/60 transition-colors duration-300"
              >
                {{ legal.label }}
              </a>
            }
          </div>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  socials = SITE_DATA.socials;

  navLinks: { label: string; route: string; fragment?: string }[] = [
    { label: 'Accueil', route: '/' },
    { label: 'Activités', route: '/', fragment: 'activites' },
    { label: 'Qui sommes-nous', route: '/', fragment: 'presentation' },
    { label: 'Le gîte des Bleuets', route: '/', fragment: 'gite' },
    { label: 'Galerie', route: '/', fragment: 'galerie' },
    { label: 'Témoignages', route: '/', fragment: 'temoignages' },
    { label: 'Tarifs', route: '/', fragment: 'sejours' },
    { label: 'FAQ', route: '/', fragment: 'faq' },
    { label: 'Contact', route: '/', fragment: 'contact' },
  ].filter((link) => isSectionVisible(link.fragment));

  activityLinks = [
    'Balades et randonnées accompagnées',
    'Randonnée mountain trail',
    'Week-ends randonnée en itinérance',
    'Stage : randonner en autonomie',
    'Gîte et accueil de cavaliers',
  ];

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  legalLinks = [
    { label: 'Mentions légales', route: '/mentions-legales' },
    { label: 'Politique de confidentialité', route: '/confidentialite' },
    { label: 'CGV', route: '/cgv' },
  ];
}
