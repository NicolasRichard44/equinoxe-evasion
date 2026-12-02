/**
 * Contenu du site qui dépend de l'environnement.
 *
 * - `site-data.ts`             : contenu réel, utilisé en production.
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
}
