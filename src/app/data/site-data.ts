import { SiteData } from './site-data.model';
import { toHikes } from './content';
import site from '../../content/site.json';
import activitiesFile from '../../content/activites.json';
import hikesFile from '../../content/randonnees.json';

/**
 * Contenu de PRODUCTION, lu depuis `src/content/*.json`.
 * Ces fichiers sont modifiés via l'interface /admin (Sveltia CMS) ou à la main.
 * N'y mettre que des informations réelles et vérifiables :
 * témoignages de vrais clients (avec leur accord), chiffres exacts, vrais comptes sociaux.
 *
 * Le typage `SiteData` est vérifié au build : un fichier JSON mal formé fait échouer
 * la CI, et l'ancienne version du site reste en ligne.
 */
export const SITE_DATA: SiteData = {
  ...site,
  activities: activitiesFile.activities,
  hikes: toHikes(hikesFile.hikes),
};
