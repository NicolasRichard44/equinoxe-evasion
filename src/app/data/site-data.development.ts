import { Hike, SiteData } from './site-data.model';
import activitiesFile from '../../content/activites.json';

/**
 * Données FACTICES, chargées uniquement en développement (`pnpm start`).
 * Elles ne sont jamais incluses dans le build de production.
 * Les activités, elles, sont les vraies (fichier JSON partagé avec la production).
 */

/** Date au format AAAA-MM-JJ, décalée de `days` jours par rapport à aujourd'hui. */
const inDays = (days: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

/** Sorties factices relatives à aujourd'hui, pour toujours avoir un calendrier rempli. */
const FAKE_HIKES: Hike[] = [
  {
    title: 'Sortie passée (ne doit pas apparaître)',
    startDate: inDays(-10),
    location: 'Violay',
    status: 'open',
  },
  {
    title: 'Balade découverte des crêtes',
    startDate: inDays(4),
    location: 'Départ du gîte, Violay',
    level: 'Tous niveaux',
    price: '45 €',
    description: 'Une demi-journée tranquille sur les chemins autour de Violay, pause goûter au sommet.',
    status: 'open',
  },
  {
    title: 'Week-end mountain trail',
    startDate: inDays(12),
    endDate: inDays(13),
    location: 'Violay — tour Matagrin',
    level: 'À l’aise aux 3 allures',
    price: '260 €',
    description: 'Deux jours de randonnée avec nuit au gîte et chevaux en paddock.',
    status: 'few',
  },
  {
    title: 'Stage : randonner en autonomie',
    startDate: inDays(26),
    endDate: inDays(27),
    location: 'Violay',
    level: 'Avec votre cheval',
    status: 'full',
  },
  {
    title: 'Randonnée en Charolais',
    startDate: inDays(41),
    endDate: inDays(43),
    location: 'Charolais',
    level: 'Cavaliers confirmés',
    price: '390 €',
    status: 'cancelled',
  },
];

export const SITE_DATA: SiteData = {
  contact: {
    address: '123 Chemin des Écuries, 12345 Nature-sur-Bois',
    phone: '+33 5 00 00 00 00',
    email: 'equinoxe.evasion@gmail.com',
  },
  heroStats: [
    { value: '15+', label: "Années d'expérience" },
    { value: '500+', label: 'Aventuriers comblés' },
    { value: '12', label: 'Itinéraires uniques' },
    { value: '100%', label: 'Évasion garantie' },
  ],
  testimonials: [
    {
      name: 'Marie-Claire Dupont',
      location: 'Paris, France',
      text: "Une expérience qui dépasse tous les mots. La complicité avec le cheval, les paysages à couper le souffle, l'accueil chaleureux de toute l'équipe... Je repars transformée.",
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?q=80&w=200&auto=format&fit=crop&facepad=3',
      activity: 'Trek multi-jours 5 jours',
    },
    {
      name: 'Thomas & Julie Berger',
      location: 'Lyon, France',
      text: "Nous avons fait le stage famille avec nos deux enfants de 8 et 11 ans. Un souvenir impérissable pour toute la famille ! Les moniteurs sont patients, pédagogues et passionnés.",
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop&facepad=3',
      activity: 'Stage famille 4 jours',
    },
    {
      name: 'Isabelle Morel',
      location: 'Bordeaux, France',
      text: "Le séjour premium a été une révélation. L'hébergement de charme, la gastronomie locale et les sorties à cheval au lever du soleil... C'est exactement ce dont j'avais besoin pour me ressourcer.",
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop&facepad=3',
      activity: 'Séjour premium 7 jours',
    },
  ],
  badges: [
    { icon: '🏅', label: "Moniteurs diplômés d'État" },
    { icon: '🌿', label: 'Éco-responsable' },
    { icon: '🛡️', label: 'Assurance incluse' },
    { icon: '⭐', label: '4.9/5 sur 200+ avis' },
    { icon: '🇫🇷', label: 'Made in France' },
  ],
  socials: [
    { name: 'Facebook', icon: 'f', url: 'https://facebook.com' },
    { name: 'Instagram', icon: '▣', url: 'https://www.instagram.com/equi_noxe_evasion/' },
    { name: 'YouTube', icon: '▷', url: 'https://youtube.com' },
    { name: 'TikTok', icon: '♪', url: 'https://tiktok.com' },
  ],
  packages: [
    {
      name: 'Découverte',
      subtitle: 'Premier contact',
      price: '89€',
      period: '/ personne',
      description: 'Demi-journée ou journée complète',
      features: [
        'Accueil et prise en main du cheval',
        'Balade guidée en nature (2h-4h)',
        'Casque et équipement fournis',
        'Encadrement moniteur diplômé',
        'Collation de bienvenue',
        'Photos souvenir incluses',
      ],
      cta: 'Réserver',
      highlighted: false,
    },
    {
      name: 'Aventure',
      subtitle: 'Le choix idéal',
      price: '490€',
      period: '/ personne',
      description: 'Séjour de 3 jours / 2 nuits',
      features: [
        'Tout inclus (hébergement + repas)',
        'Randonnée itinérante 3 jours',
        'Bivouac ou gîte de charme',
        'Guide nature expert local',
        'Équipement complet fourni',
        'Repas du terroir & petit-déjeuner',
        'Assurance complète',
        'Transferts inclus',
      ],
      cta: 'Réserver ce séjour',
      highlighted: true,
      tag: 'Le plus populaire',
    },
    {
      name: 'Premium',
      subtitle: 'L\'expérience ultime',
      price: '1 290€',
      period: '/ personne',
      description: 'Séjour de 7 jours / 6 nuits',
      features: [
        'Hébergement haut de gamme',
        'Trek itinérant 7 jours',
        'Gastronomie locale raffinée',
        'Guide dédié & photographe',
        'Accès SPA et détente',
        'Vins et spiritueux locaux',
        'Transferts privés inclus',
        'Personnalisation totale du séjour',
      ],
      cta: 'Nous contacter',
      highlighted: false,
    },
  ],
  faqs: [
    {
      question: 'Faut-il savoir monter à cheval pour participer ?',
      answer: 'Absolument pas ! Nous accueillons tous les niveaux, du grand débutant au cavalier confirmé. Nos formules "Découverte" et "Stage famille" sont spécialement pensées pour les personnes n\'ayant jamais ou peu monté à cheval. Nos moniteurs diplômés d\'État s\'adaptent à chacun.',
    },
    {
      question: "Quel âge minimum est requis ?",
      answer: "Les enfants sont acceptés dès l'âge de 6 ans pour les stages familles et activités adaptées. Pour les treks et séjours aventure, nous recommandons un minimum de 10-12 ans. Les adolescents et adultes de tous âges sont les bienvenus.",
    },
    {
      question: 'Quels équipements dois-je apporter ?',
      answer: "Nous fournissons tout le matériel équestre (casque homologué, gilet de protection, selle, harnachement). Pour vous, nous recommandons des vêtements confortables et solides, des chaussures à talon léger ou des bottes, et une tenue de rechange. Pour les séjours multi-jours, nous vous envoyons une liste détaillée.",
    },
    {
      question: "Les séjours sont-ils assurés ?",
      answer: "Oui, tous nos séjours incluent une assurance responsabilité civile complète. Nos chevaux sont régulièrement suivis par un vétérinaire. Nous vous recommandons de souscrire à une assurance annulation voyage pour vous couvrir en cas d'imprévu de votre côté.",
    },
    {
      question: 'Comment se déroule la réservation ?',
      answer: "La réservation se fait en 3 étapes simples : contactez-nous via le formulaire ou par téléphone pour vérifier les disponibilités, nous établissons votre devis personnalisé, puis vous confirmez avec un acompte de 30%. Le solde est dû 15 jours avant votre arrivée.",
    },
    {
      question: 'Quelle est la politique d\'annulation ?',
      answer: "Annulation jusqu'à 30 jours avant : remboursement intégral. Entre 15 et 30 jours : remboursement à 50%. Moins de 15 jours : l'acompte est conservé mais nous proposons un report sur une autre date disponible. En cas de météo dangereuse, nous reportons sans frais.",
    },
    {
      question: 'Les repas et l\'hébergement sont-ils inclus ?',
      answer: "Cela dépend de la formule choisie. La formule Découverte inclut une collation. La formule Aventure comprend hébergement en gîte de charme ou bivouac et tous les repas du terroir. La formule Premium propose un hébergement haut de gamme avec restauration gastronomique.",
    },
  ],
  activities: activitiesFile.activities,
  hikes: FAKE_HIKES,
};
