/**
 * Contenu du site qui dépend de l'environnement.
 *
 * - `site-data.ts`             : contenu réel, utilisé en production. Il est lu
 *                                depuis les fichiers JSON de `src/content/`,
 *                                modifiables via l'interface /admin (Sveltia CMS).
 * - `site-data.development.ts` : données factices pour tester le rendu,
 *                                substitué via `fileReplacements` (angular.json)
 *                                en configuration `development` uniquement.
 *
 * Une liste vide ou une valeur `null` masque l'élément correspondant sur le site.
 */
export interface Testimonial {
  name: string;
  location: string;
  text: string;
  rating: number;
  avatar: string;
  activity: string;
}

export interface Badge {
  icon: string;
  label: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface SocialLink {
  name: string;
  icon: string;
  url: string;
}

export interface Package {
  name: string;
  subtitle: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
  tag?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** Carte « aventure » de la section Activités. */
export interface Activity {
  title: string;
  description: string;
  duration: string;
  level: string;
  image: string;
  tag: string;
}

export type HikeStatus = 'open' | 'few' | 'full' | 'cancelled';

/** Sortie programmée, affichée dans le calendrier. */
export interface Hike {
  title: string;
  /** Date de début, au format AAAA-MM-JJ. */
  startDate: string;
  /** Date de fin (sorties sur plusieurs jours), au format AAAA-MM-JJ. */
  endDate?: string;
  location: string;
  level?: string;
  price?: string;
  description?: string;
  status: HikeStatus;
}

export interface SiteData {
  contact: {
    address: string | null;
    phone: string | null;
    email: string | null;
  };
  heroStats: Stat[];
  testimonials: Testimonial[];
  badges: Badge[];
  socials: SocialLink[];
  /** Formules et tarifs (section « Séjours »). */
  packages: Package[];
  /** Questions fréquentes. */
  faqs: FaqItem[];
  /** Cartes de la section Activités. */
  activities: Activity[];
  /** Sorties du calendrier (les sorties passées sont masquées automatiquement). */
  hikes: Hike[];
}
