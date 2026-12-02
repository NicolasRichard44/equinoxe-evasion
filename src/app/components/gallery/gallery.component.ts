import { Component, signal } from '@angular/core';
import { RevealDirective } from '../../shared/directives/reveal.directive';

interface GalleryImage {
  url: string;
  alt: string;
  span?: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <section id="galerie" class="py-28 bg-earth-50">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">

        <!-- Header -->
        <div class="text-center mb-16" appReveal>
          <p class="font-body text-gold-600 text-xs tracking-[0.5em] uppercase mb-4">En images</p>
          <h2 class="font-heading text-earth-900 text-4xl sm:text-5xl lg:text-6xl font-light mb-6">
            La <em class="italic text-earth-600">galerie</em>
          </h2>
          <p class="font-body text-earth-600 text-lg max-w-xl mx-auto font-light">
            Quelques instants partagés sur les chemins, au fil des sorties et des saisons. La suite sur Instagram !
          </p>
          <div class="w-16 h-px bg-gold-400 mx-auto mt-8"></div>
        </div>

        <!-- Masonry Grid -->
        <div class="grid grid-cols-2 lg:grid-cols-4 grid-flow-dense gap-3 auto-rows-[160px] sm:auto-rows-[200px]">
          @for (img of images; track img.alt; let i = $index) {
            <div
              appReveal
              [delay]="(i % 4) * 100"
              [class]="'group relative overflow-hidden cursor-pointer ' + (img.span ?? '')"
              (click)="openLightbox(i)"
            >
              <img
                [src]="img.url"
                [alt]="img.alt"
                loading="lazy"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              >
              <div class="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500 flex items-center justify-center">
                <svg class="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/>
                </svg>
              </div>
            </div>
          }
        </div>

        <div class="text-center mt-12" appReveal>
          <a href="https://www.instagram.com/equi_noxe_evasion/" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center gap-3 px-8 py-4 border border-earth-900/30 text-earth-900 text-sm tracking-widest uppercase font-body hover:bg-earth-900 hover:text-white transition-all duration-300">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
            </svg>
            Suivre &#64;equi_noxe_evasion
          </a>
        </div>
      </div>

      <!-- Lightbox -->
      @if (lightboxIndex() !== null) {
        <div
          class="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          (click)="closeLightbox()"
        >
          <button
            class="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            (click)="closeLightbox()"
            aria-label="Fermer"
          >
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
          <img
            [src]="images[lightboxIndex()!].url"
            [alt]="images[lightboxIndex()!].alt"
            class="max-h-[90vh] max-w-[90vw] object-contain"
            (click)="$event.stopPropagation()"
          >
          <button
            class="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
            (click)="prevImage($event)"
            aria-label="Précédent"
          >
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          <button
            class="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
            (click)="nextImage($event)"
            aria-label="Suivant"
          >
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      }
    </section>
  `,
})
export class GalleryComponent {
  lightboxIndex = signal<number | null>(null);

  // Photos du compte Instagram @equi_noxe_evasion
  images: GalleryImage[] = [
    { url: 'images/photos/chloe-nini-plage.jpg', alt: 'Chloé et Nini au galop sur la plage', span: 'col-span-2 row-span-2' },
    { url: 'images/photos/balade-foret.jpg', alt: "Pause au bord d'une flaque pendant une balade en forêt, en automne", span: 'row-span-2' },
    { url: 'images/photos/rando-chemin.jpg', alt: 'Cavalières sur un chemin de campagne pendant une randonnée', span: 'row-span-2' },
    { url: 'images/photos/chloe-nini-pre.jpg', alt: 'Chloé en randonnée sur Nini, sacoches et chien sur la selle', span: 'col-span-2 row-span-2' },
    { url: 'images/photos/complicite-pre.jpg', alt: 'Moment de complicité au pré avec un cheval pie', span: 'row-span-2' },
    { url: 'images/photos/yakari.jpg', alt: 'Yakari, petit hongre pie, au pré', span: 'row-span-2' },
  ];

  openLightbox(index: number): void {
    this.lightboxIndex.set(index);
    document.body.style.overflow = 'hidden';
  }

  closeLightbox(): void {
    this.lightboxIndex.set(null);
    document.body.style.overflow = '';
  }

  prevImage(e: Event): void {
    e.stopPropagation();
    const current = this.lightboxIndex();
    if (current !== null) {
      this.lightboxIndex.set((current - 1 + this.images.length) % this.images.length);
    }
  }

  nextImage(e: Event): void {
    e.stopPropagation();
    const current = this.lightboxIndex();
    if (current !== null) {
      this.lightboxIndex.set((current + 1) % this.images.length);
    }
  }
}
