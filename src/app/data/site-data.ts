import { SiteData } from './site-data.model';

/**
 * Contenu de PRODUCTION.
 * N'y mettre que des informations réelles et vérifiables :
 * témoignages de vrais clients (avec leur accord), chiffres exacts, vrais comptes sociaux.
 */
export const SITE_DATA: SiteData = {
  contact: {
    address: 'Violay (Loire), entre monts du Lyonnais et Forez',
    phone: null,
    email: 'equinoxe.evasion@gmail.com',
  },
  heroStats: [],
  testimonials: [],
  badges: [],
  socials: [
    { name: 'Instagram', icon: '▣', url: 'https://www.instagram.com/equi_noxe_evasion/' },
  ],
  packages: [],
  faqs: [],
};
