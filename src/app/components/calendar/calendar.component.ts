import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SITE_DATA } from '../../data/site-data';
import { Hike, HikeStatus } from '../../data/site-data.model';

interface CalendarEntry extends Hike {
  /** Jour(s) affichés dans la pastille, ex. « 13 » ou « 13–14 ». */
  days: string;
  /** Jour(s) de la semaine, ex. « sam. » ou « sam. → dim. ». */
  weekdays: string;
  /** Date complète lisible, pour les lecteurs d'écran. */
  fullDate: string;
}

interface CalendarMonth {
  label: string;
  entries: CalendarEntry[];
}

const STATUS_LABELS: Record<HikeStatus, string> = {
  open: 'Places disponibles',
  few: 'Dernières places',
  full: 'Complet',
  cancelled: 'Annulée',
};

/** « 2026-12-13 » → date locale (évite le décalage UTC de `new Date('2026-12-13')`). */
const parseDate = (iso: string): Date => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
};

const monthFormat = new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' });
const weekdayFormat = new Intl.DateTimeFormat('fr-FR', { weekday: 'short' });
const fullFormat = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

const toEntry = (hike: Hike): CalendarEntry => {
  const start = parseDate(hike.startDate);
  const end = hike.endDate ? parseDate(hike.endDate) : undefined;
  const sameMonth = !end || end.getMonth() === start.getMonth();
  return {
    ...hike,
    days: end
      ? `${start.getDate()}${sameMonth ? '' : ' ' + new Intl.DateTimeFormat('fr-FR', { month: 'short' }).format(start)}–${end.getDate()}`
      : `${start.getDate()}`,
    weekdays: end ? `${weekdayFormat.format(start)} → ${weekdayFormat.format(end)}` : weekdayFormat.format(start),
    fullDate: end ? `du ${fullFormat.format(start)} au ${fullFormat.format(end)}` : fullFormat.format(start),
  };
};

/** Sorties à venir (ou en cours), triées et regroupées par mois de début. */
const buildMonths = (hikes: Hike[], today: Date): CalendarMonth[] => {
  const todayIso = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');

  const upcoming = hikes
    .filter((hike) => (hike.endDate ?? hike.startDate) >= todayIso)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));

  const months: CalendarMonth[] = [];
  for (const hike of upcoming) {
    const label = monthFormat.format(parseDate(hike.startDate));
    const last = months.at(-1);
    if (last?.label === label) {
      last.entries.push(toEntry(hike));
    } else {
      months.push({ label, entries: [toEntry(hike)] });
    }
  }
  return months;
};

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [RevealDirective, RouterLink],
  template: `
    <section id="calendrier" class="py-28 bg-earth-50">
      <div class="max-w-5xl mx-auto px-6 lg:px-8">

        <!-- Header -->
        <div class="text-center mb-16" appReveal>
          <p class="font-body text-gold-600 text-xs tracking-[0.5em] uppercase mb-4">Calendrier</p>
          <h2 class="font-heading text-earth-900 text-4xl sm:text-5xl lg:text-6xl font-light mb-6">
            Les prochaines <em class="italic text-gold-600">sorties</em>
          </h2>
          <p class="font-body text-earth-600 text-lg max-w-2xl mx-auto font-light">
            Les randonnées programmées en petit groupe. Pour réserver une place ou proposer une autre date, écrivez-moi.
          </p>
          <div class="w-16 h-px bg-gold-400 mx-auto mt-8"></div>
        </div>

        @if (months.length) {
          <div class="space-y-14">
            @for (month of months; track month.label) {
              <div appReveal>
                <h3 class="font-heading text-earth-800 text-2xl capitalize mb-6 flex items-center gap-4">
                  {{ month.label }}
                  <span class="flex-1 h-px bg-earth-200" aria-hidden="true"></span>
                </h3>

                <ul class="space-y-4">
                  @for (entry of month.entries; track entry.startDate + entry.title) {
                    <li
                      class="bg-white shadow-sm flex flex-col sm:flex-row transition-shadow duration-300 hover:shadow-lg"
                      [class.opacity-60]="entry.status === 'cancelled'"
                    >
                      <!-- Date -->
                      <div class="sm:w-36 shrink-0 bg-earth-900 text-white flex sm:flex-col items-center justify-center gap-3 sm:gap-1 px-6 py-4">
                        <span class="sr-only">{{ entry.fullDate }}</span>
                        <span class="font-heading text-3xl leading-none" aria-hidden="true">{{ entry.days }}</span>
                        <span class="font-body text-xs uppercase tracking-widest text-gold-400" aria-hidden="true">{{ entry.weekdays }}</span>
                      </div>

                      <!-- Contenu -->
                      <div class="flex-1 p-6 sm:p-8">
                        <div class="flex flex-wrap items-start justify-between gap-3 mb-2">
                          <h4
                            class="font-heading text-earth-900 text-xl sm:text-2xl"
                            [class.line-through]="entry.status === 'cancelled'"
                          >
                            {{ entry.title }}
                          </h4>
                          <span
                            class="text-xs px-3 py-1 tracking-widest uppercase font-body whitespace-nowrap"
                            [class]="statusClass[entry.status]"
                          >
                            {{ statusLabel[entry.status] }}
                          </span>
                        </div>

                        <p class="font-body text-sm text-earth-600 flex flex-wrap gap-x-6 gap-y-1 mb-3">
                          <span>📍 {{ entry.location }}</span>
                          @if (entry.level) {
                            <span>🐴 {{ entry.level }}</span>
                          }
                          @if (entry.price) {
                            <span>💶 {{ entry.price }}</span>
                          }
                        </p>

                        @if (entry.description) {
                          <p class="font-body text-earth-600 text-sm leading-relaxed mb-4">{{ entry.description }}</p>
                        }

                        @if (entry.status === 'open' || entry.status === 'few') {
                          <a
                            routerLink="/"
                            fragment="contact"
                            class="group/btn inline-flex items-center gap-2 text-sm text-earth-700 font-body tracking-widest uppercase hover:text-gold-600 transition-colors duration-300"
                          >
                            Réserver
                            <svg class="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                            </svg>
                          </a>
                        }
                      </div>
                    </li>
                  }
                </ul>
              </div>
            }
          </div>
        } @else {
          <div class="text-center bg-white shadow-sm px-8 py-12 max-w-2xl mx-auto" appReveal>
            <p class="font-heading text-earth-800 text-2xl mb-3">Pas de sortie programmée pour le moment</p>
            <p class="font-body text-earth-600 leading-relaxed">
              Les prochaines dates arrivent bientôt et sont aussi annoncées sur Instagram.
              Vous pouvez aussi me contacter pour organiser une sortie à la demande.
            </p>
          </div>
        }
      </div>
    </section>
  `,
})
export class CalendarComponent {
  // Modifiable via /admin (fichier src/content/randonnees.json).
  // Calculé à l'ouverture de la page : les sorties passées disparaissent sans republier le site.
  months = buildMonths(SITE_DATA.hikes, new Date());

  statusLabel = STATUS_LABELS;
  statusClass: Record<HikeStatus, string> = {
    open: 'bg-forest-100 text-forest-500',
    few: 'bg-gold-300 text-earth-900',
    full: 'bg-earth-200 text-earth-800',
    cancelled: 'bg-earth-100 text-earth-600',
  };
}
