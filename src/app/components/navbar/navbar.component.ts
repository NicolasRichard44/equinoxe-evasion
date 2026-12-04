import {
  Component, signal, HostListener, inject, PLATFORM_ID
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { isSectionVisible } from '../../data/sections';
import { LogoComponent } from '../../shared/logo/logo.component';

interface NavLink {
  label: string;
  fragment?: string; // absent : lien vers le haut de la page, URL sans ancre
  route: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, LogoComponent],
  template: `
    <header
      [class]="scrolled()
        ? 'fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-earth-900/95 backdrop-blur-md shadow-lg shadow-black/20'
        : 'fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-earth-900'"
    >
      <nav class="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between gap-8 h-20">

        <!-- Logo -->
        <a routerLink="/" (click)="scrollToTop()" aria-label="Equi'Noxe Évasion — accueil" class="transition-opacity duration-300 hover:opacity-85">
          <app-logo />
        </a>

        <!-- Desktop Links -->
        <ul class="hidden xl:flex items-center gap-4 2xl:gap-7">
          @for (link of navLinks; track link.label) {
            <li>
              <a
                [routerLink]="link.route"
                [fragment]="link.fragment"
                (click)="!link.fragment && scrollToTop()"
                class="font-body text-sm tracking-wider 2xl:tracking-widest uppercase whitespace-nowrap text-white/80 hover:text-gold-400 transition-colors duration-300 relative group"
              >
                {{ link.label }}
                <span class="absolute -bottom-1 left-0 w-0 h-px bg-gold-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
          }
        </ul>

        <!-- CTA -->
        <div class="hidden xl:flex items-center gap-4">
          <a
            routerLink="/"
            fragment="contact"
            class="px-6 py-2.5 border border-gold-400 text-gold-400 text-sm tracking-widest uppercase font-body hover:bg-gold-600 hover:border-gold-600 hover:text-white transition-all duration-300"
          >
            Réserver
          </a>
        </div>

        <!-- Mobile Menu Button -->
        <button
          class="xl:hidden flex flex-col gap-1.5 p-2"
          (click)="toggleMenu()"
          aria-label="Menu"
        >
          <span [class]="mobileOpen() ? 'w-6 h-0.5 bg-white rotate-45 translate-y-2 transition-all duration-300' : 'w-6 h-0.5 bg-white transition-all duration-300'"></span>
          <span [class]="mobileOpen() ? 'w-6 h-0.5 bg-white opacity-0 transition-all duration-300' : 'w-6 h-0.5 bg-white transition-all duration-300'"></span>
          <span [class]="mobileOpen() ? 'w-6 h-0.5 bg-white -rotate-45 -translate-y-2 transition-all duration-300' : 'w-6 h-0.5 bg-white transition-all duration-300'"></span>
        </button>
      </nav>

      <!-- Mobile Menu -->
      <div
        [class]="mobileOpen()
          ? 'xl:hidden bg-earth-900/98 backdrop-blur-lg border-t border-white/10 px-6 py-8 flex flex-col gap-6 transition-all duration-300'
          : 'xl:hidden max-h-0 overflow-hidden transition-all duration-300'"
      >
        @for (link of navLinks; track link.label) {
          <a
            [routerLink]="link.route"
            [fragment]="link.fragment"
            (click)="toggleMenu(); !link.fragment && scrollToTop()"
            class="font-body text-base tracking-widest uppercase text-white/80 hover:text-gold-400 transition-colors duration-300"
          >
            {{ link.label }}
          </a>
        }
        <a
          routerLink="/"
          fragment="contact"
          (click)="toggleMenu()"
          class="mt-2 px-6 py-3 border border-gold-400 text-gold-400 text-sm tracking-widest uppercase text-center hover:bg-gold-600 hover:border-gold-600 hover:text-white transition-all duration-300"
        >
          Réserver
        </a>
      </div>
    </header>
  `,
})
export class NavbarComponent {
  private platformId = inject(PLATFORM_ID);

  scrolled = signal(false);
  mobileOpen = signal(false);

  navLinks: NavLink[] = [
    { label: 'Accueil', route: '/' },
    { label: 'Activités', fragment: 'activites', route: '/' },
    { label: 'Calendrier', fragment: 'calendrier', route: '/' },
    { label: 'Qui sommes-nous', fragment: 'presentation', route: '/' },
    { label: 'Le gîte', fragment: 'gite', route: '/' },
    { label: 'Tarifs', fragment: 'sejours', route: '/' },
    { label: 'Galerie', fragment: 'galerie', route: '/' },
    { label: 'Témoignages', fragment: 'temoignages', route: '/' },
    { label: 'Contact', fragment: 'contact', route: '/' },
  ].filter((link) => isSectionVisible(link.fragment));

  @HostListener('window:scroll')
  onScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.scrolled.set(window.scrollY > 60);
    }
  }

  /** Remonte en haut de page (le routeur ignore un clic vers l'URL déjà affichée). */
  scrollToTop(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  toggleMenu(): void {
    this.mobileOpen.update((v) => !v);
  }
}
