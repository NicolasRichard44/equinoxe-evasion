import { Component } from '@angular/core';
import { LEGAL_INFO } from '../../data/legal-info';
import { LegalFieldComponent } from './legal-field.component';
import { LegalLayoutComponent } from './legal-layout.component';

@Component({
  selector: 'app-confidentialite',
  standalone: true,
  imports: [LegalLayoutComponent, LegalFieldComponent],
  template: `
    <app-legal-layout title="Politique de confidentialité">
      <p>
        Cette page explique quelles données personnelles sont collectées sur ce site, pourquoi, et quels
        sont vos droits, conformément au Règlement général sur la protection des données (RGPD).
      </p>

      <h2>Responsable du traitement</h2>
      <p>
        <app-legal-field [value]="info.responsable" label="prénom et nom" /> — {{ info.nomCommercial }},
        joignable à <a [href]="'mailto:' + info.email">{{ info.email }}</a>.
      </p>

      <h2>Données collectées</h2>
      <p>Le site ne collecte des données que lorsque vous remplissez le formulaire de contact :</p>
      <ul>
        <li>prénom et nom ;</li>
        <li>adresse e-mail ;</li>
        <li>contenu de votre message.</li>
      </ul>
      <p>
        <strong>Finalité :</strong> répondre à votre demande d'information ou de réservation.<br />
        <strong>Base légale :</strong> mesures précontractuelles prises à votre demande (article 6.1.b du RGPD).
      </p>

      <h2>Destinataires et sous-traitants</h2>
      <p>Vos données ne sont ni vendues ni cédées. Elles transitent par :</p>
      <ul>
        <li><strong>FormSubmit</strong> (formsubmit.co), service qui achemine le formulaire jusqu'à ma boîte e-mail ;</li>
        <li><strong>Google (Gmail)</strong>, qui héberge cette boîte e-mail ;</li>
        <li><strong>{{ info.hebergeur.nom }}</strong>, hébergeur du site.</li>
      </ul>
      <p>
        Ces prestataires peuvent traiter des données hors de l'Union européenne, notamment aux États-Unis,
        dans le cadre des garanties prévues par le RGPD (Data Privacy Framework ou clauses contractuelles types).
      </p>

      <h2>Durée de conservation</h2>
      <p>
        Les messages sont conservés <app-legal-field [value]="info.dureeConservation" label="durée, ex. 3 ans après le dernier échange" />,
        puis supprimés.
      </p>

      <h2>Cookies et mesure d'audience</h2>
      <p>
        Ce site ne dépose <strong>aucun cookie</strong> et n'utilise aucun outil de mesure d'audience ni de
        publicité. Les polices de caractères sont hébergées sur le site lui-même : aucune requête n'est
        envoyée à Google Fonts. En revanche, les sites Instagram et Airbnb vers lesquels pointent certains
        liens appliquent leurs propres règles une fois que vous les ouvrez.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de
        portabilité sur vos données. Pour l'exercer, écrivez à
        <a [href]="'mailto:' + info.email">{{ info.email }}</a>. Je réponds dans un délai d'un mois.
      </p>
      <p>
        Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL
        (<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>).
      </p>
    </app-legal-layout>
  `,
})
export class ConfidentialiteComponent {
  info = LEGAL_INFO;
}
