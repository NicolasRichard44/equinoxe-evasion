import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'Équinoxe Évasion — Randonnées équestres & aventures nature',
  },
  {
    path: 'mentions-legales',
    loadComponent: () => import('./pages/legal/mentions-legales.component').then((m) => m.MentionsLegalesComponent),
    title: 'Mentions légales — Équinoxe Évasion',
  },
  {
    path: 'confidentialite',
    loadComponent: () => import('./pages/legal/confidentialite.component').then((m) => m.ConfidentialiteComponent),
    title: 'Politique de confidentialité — Équinoxe Évasion',
  },
  {
    path: 'cgv',
    loadComponent: () => import('./pages/legal/cgv.component').then((m) => m.CgvComponent),
    title: 'Conditions générales de vente — Équinoxe Évasion',
  },
  { path: '**', redirectTo: '' },
];
