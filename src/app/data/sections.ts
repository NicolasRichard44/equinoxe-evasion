import { SITE_DATA } from './site-data';

/** Sections masquées faute de contenu réel (leurs liens de navigation disparaissent aussi). */
const HIDDEN_SECTIONS = new Set<string>([
  ...(SITE_DATA.testimonials.length ? [] : ['temoignages']),
  ...(SITE_DATA.packages.length ? [] : ['sejours']),
  ...(SITE_DATA.faqs.length ? [] : ['faq']),
]);

/** Un lien sans ancre (haut de page) est toujours visible. */
export const isSectionVisible = (fragment?: string): boolean =>
  !fragment || !HIDDEN_SECTIONS.has(fragment);
