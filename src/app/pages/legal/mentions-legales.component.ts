import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LEGAL_INFO } from '../../data/legal-info';
import { LegalFieldComponent } from './legal-field.component';
import { LegalLayoutComponent } from './legal-layout.component';

@Component({
  selector: 'app-mentions-legales',
  standalone: true,
  imports: [LegalLayoutComponent, LegalFieldComponent, RouterLink],
  template: `
    <app-legal-layout title="Mentions légales">
      <p>
        Conformément à la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN),
        voici les informations relatives à l'éditeur et à l'hébergeur de ce site.
      </p>

      <h2>Éditeur du site</h2>
      <ul>
        <li><strong>Nom commercial :</strong> {{ info.nomCommercial }}</li>
        <li><strong>Exploitante :</strong> <app-legal-field [value]="info.responsable" label="prénom et nom" /></li>
        <li><strong>Statut juridique :</strong> <app-legal-field [value]="info.statut" label="forme juridique" /></li>
        <li><strong>SIRET :</strong> <app-legal-field [value]="info.siret" label="numéro SIRET" /></li>
        <li><strong>Adresse :</strong> <app-legal-field [value]="info.adresse" label="adresse postale" /></li>
        <li><strong>E-mail :</strong> <a [href]="'mailto:' + info.email">{{ info.email }}</a></li>
        @if (info.telephone) {
          <li><strong>Téléphone :</strong> {{ info.telephone }}</li>
        }
      </ul>

      <h2>Directrice de la publication</h2>
      <p><app-legal-field [value]="info.responsable" label="prénom et nom" />, en qualité d'exploitante.</p>

      <h2>Hébergement</h2>
      <p>
        {{ info.hebergeur.nom }}<br />
        {{ info.hebergeur.adresse }}<br />
        <a [href]="info.hebergeur.site" target="_blank" rel="noopener noreferrer">{{ info.hebergeur.site }}</a>
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        L'ensemble des contenus de ce site (textes, photographies, logo, illustrations) est la propriété
        d'{{ info.nomCommercial }}, sauf mention contraire. Toute reproduction, totale ou partielle, sans
        autorisation écrite préalable est interdite.
      </p>
      <p>
        Les personnes reconnaissables sur les photographies ont donné leur accord pour leur diffusion.
        Pour demander le retrait d'une image, écrivez à <a [href]="'mailto:' + info.email">{{ info.email }}</a>.
      </p>

      <h2>Liens externes</h2>
      <p>
        Ce site contient des liens vers des services tiers (Instagram, Airbnb). {{ info.nomCommercial }}
        n'est pas responsable de leur contenu ni de leurs pratiques en matière de données personnelles.
      </p>

      <h2>Données personnelles</h2>
      <p>
        Le traitement des données transmises via le formulaire de contact est décrit dans la
        <a routerLink="/confidentialite">politique de confidentialité</a>.
      </p>
    </app-legal-layout>
  `,
})
export class MentionsLegalesComponent {
  info = LEGAL_INFO;
}
