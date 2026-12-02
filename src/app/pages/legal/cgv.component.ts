import { Component } from '@angular/core';
import { LEGAL_INFO } from '../../data/legal-info';
import { LegalFieldComponent } from './legal-field.component';
import { LegalLayoutComponent } from './legal-layout.component';

/**
 * Conditions générales de vente des activités équestres.
 * Les conditions financières (acompte, annulation…) ne sont PAS inventées :
 * elles restent marquées « à compléter » tant qu'elles n'ont pas été fixées.
 */
@Component({
  selector: 'app-cgv',
  standalone: true,
  imports: [LegalLayoutComponent, LegalFieldComponent],
  template: `
    <app-legal-layout title="Conditions générales de vente">
      <h2>1. Objet</h2>
      <p>
        Les présentes conditions s'appliquent aux prestations d'accompagnement en tourisme équestre proposées
        par {{ info.nomCommercial }} (<app-legal-field [value]="info.responsable" label="prénom et nom" />,
        SIRET <app-legal-field [value]="info.siret" label="numéro SIRET" />) : balades et randonnées
        accompagnées, randonnées mountain trail, week-ends en itinérance et stages.
      </p>
      <p>
        <strong>Le gîte des Bleuets</strong> se réserve exclusivement sur
        <a [href]="info.airbnbUrl" target="_blank" rel="noopener noreferrer">Airbnb</a> : sa réservation, son
        paiement et son annulation sont régis par les conditions de la plateforme et par la politique
        d'annulation affichée sur l'annonce.
      </p>

      <h2>2. Réservation</h2>
      <p>
        Toute demande se fait via le formulaire de contact ou par e-mail. La réservation devient ferme après
        confirmation écrite de ma part et <app-legal-field [value]="null" label="conditions : acompte, montant, moyen de paiement" />.
      </p>

      <h2>3. Prix et paiement</h2>
      <p>
        Les tarifs sont communiqués sur demande, par devis, en euros toutes taxes comprises.
        <app-legal-field [value]="null" label="mention TVA (ex. « TVA non applicable, art. 293 B du CGI »), échéance du solde" />
      </p>

      <h2>4. Annulation et report</h2>
      <ul>
        <li><strong>Par le client :</strong> <app-legal-field [value]="null" label="barème de remboursement selon le délai" /></li>
        <li>
          <strong>Par {{ info.nomCommercial }} :</strong> en cas de conditions météo dangereuses, d'indisponibilité
          d'un cheval ou de nombre insuffisant de participants, la sortie est reportée ou intégralement remboursée.
        </li>
      </ul>
      <p>
        Conformément à l'article L221-28 du Code de la consommation, le droit de rétractation ne s'applique pas
        aux prestations de loisirs fournies à une date déterminée.
      </p>

      <h2>5. Conditions de participation</h2>
      <ul>
        <li>Chaque participant signale son niveau équestre, son poids et toute contre-indication médicale lors de la réservation.</li>
        <li>Le port du casque est obligatoire ; des chaussures adaptées sont requises.</li>
        <li>Les mineurs participent sous la responsabilité de leur représentant légal. <app-legal-field [value]="null" label="âge minimum" /></li>
        <li>L'accompagnatrice peut adapter l'itinéraire ou interrompre la sortie si la sécurité des cavaliers ou des chevaux l'exige.</li>
      </ul>

      <h2>6. Assurance et responsabilité</h2>
      <p>
        {{ info.nomCommercial }} est couverte par une assurance responsabilité civile professionnelle
        <app-legal-field [value]="null" label="nom de l'assureur et n° de contrat" />. L'équitation comporte des
        risques inhérents ; il est recommandé à chaque participant de disposer d'une assurance individuelle
        accident (incluse notamment dans la licence FFE).
      </p>

      <h2>7. Droit à l'image</h2>
      <p>
        Des photos peuvent être prises pendant les sorties. Elles ne sont publiées (site, Instagram) qu'avec
        l'accord des personnes reconnaissables.
      </p>

      <h2>8. Réclamations et médiation</h2>
      <p>
        Toute réclamation est à adresser à <a [href]="'mailto:' + info.email">{{ info.email }}</a>. À défaut de
        solution amiable, le client peut recourir gratuitement au médiateur de la consommation :
        <app-legal-field [value]="info.mediateur" label="nom et coordonnées du médiateur" />.
      </p>
      <p>Les présentes conditions sont soumises au droit français.</p>
    </app-legal-layout>
  `,
})
export class CgvComponent {
  info = LEGAL_INFO;
}
