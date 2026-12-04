import { Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { ActivitiesComponent } from '../../components/activities/activities.component';
import { CalendarComponent } from '../../components/calendar/calendar.component';
import { GalleryComponent } from '../../components/gallery/gallery.component';
import { TestimonialsComponent } from '../../components/testimonials/testimonials.component';
import { PricingComponent } from '../../components/pricing/pricing.component';
import { FaqComponent } from '../../components/faq/faq.component';
import { ContactComponent } from '../../components/contact/contact.component';
import { PresentationComponent } from '../../components/presentation/presentation.component';
import { GiteComponent } from '../../components/gite/gite.component';
import { isSectionVisible } from '../../data/sections';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    ActivitiesComponent,
    CalendarComponent,
    GalleryComponent,
    TestimonialsComponent,
    PricingComponent,
    FaqComponent,
    ContactComponent,
    PresentationComponent,
    GiteComponent,
  ],
  template: `
    <main>
      <app-hero />
      <app-activities />
      <app-calendar />
      <app-presentation />
      <app-gite />
      <app-gallery />
      @if (show('temoignages')) {
        <app-testimonials />
      }
      @if (show('sejours')) {
        <app-pricing />
      }
      @if (show('faq')) {
        <app-faq />
      }
      <app-contact />
    </main>
  `,
})
export class HomeComponent {
  show = isSectionVisible;
}
