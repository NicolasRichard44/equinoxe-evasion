import { Hike, HikeStatus } from './site-data.model';

/**
 * Normalisation des données saisies dans le CMS.
 *
 * Le CMS enregistre une chaîne vide pour un champ facultatif laissé vide :
 * on la convertit en `undefined` pour que le gabarit masque l'information.
 */
const HIKE_STATUSES: readonly HikeStatus[] = ['open', 'few', 'full', 'cancelled'];
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const optional = (value: string | null | undefined): string | undefined =>
  value?.trim() ? value.trim() : undefined;

interface RawHike {
  title: string;
  startDate: string;
  endDate?: string | null;
  location: string;
  level?: string | null;
  price?: string | null;
  description?: string | null;
  status?: string | null;
}

/** Écarte les sorties mal saisies (date illisible) plutôt que de casser la page. */
export const toHikes = (raw: readonly RawHike[]): Hike[] =>
  raw
    .filter((hike) => ISO_DATE.test(hike.startDate))
    .map((hike) => {
      const endDate = optional(hike.endDate);
      return {
        title: hike.title,
        startDate: hike.startDate,
        endDate: endDate && ISO_DATE.test(endDate) && endDate > hike.startDate ? endDate : undefined,
        location: hike.location,
        level: optional(hike.level),
        price: optional(hike.price),
        description: optional(hike.description),
        status: HIKE_STATUSES.find((s) => s === hike.status) ?? 'open',
      };
    });
