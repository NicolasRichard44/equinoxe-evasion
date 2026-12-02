/**
 * Informations des pages légales (mentions légales, confidentialité, CGV).
 * Une valeur `null` s'affiche comme un champ « à compléter » bien visible :
 * tout doit être renseigné avant la mise en ligne.
 */
export const LEGAL_INFO = {
  /** Nom commercial */
  nomCommercial: "Equi'Noxe Évasion",
  /** Prénom et nom de l'exploitante (éditrice et directrice de la publication) */
  responsable: null as string | null,
  /** Forme juridique, ex. « Entreprise individuelle (micro-entreprise) » */
  statut: null as string | null,
  siret: null as string | null,
  /** Adresse postale complète du siège */
  adresse: null as string | null,
  email: 'equinoxe.evasion@gmail.com',
  telephone: null as string | null,
  /** Médiateur de la consommation (obligatoire pour la vente aux particuliers) */
  mediateur: null as string | null,
  /** Durée de conservation des messages reçus via le formulaire */
  dureeConservation: null as string | null,
  hebergeur: {
    nom: 'Netlify, Inc.',
    adresse: '44 Montgomery Street, Suite 300, San Francisco, CA 94104, États-Unis',
    site: 'https://www.netlify.com',
  },
  airbnbUrl: 'https://www.airbnb.fr/rooms/1682432499590783645',
  miseAJour: 'décembre 2026',
};
