import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité | La Bâtisphère",
  description: "Comment La Bâtisphère collecte, utilise et protège les données personnelles transmises via son site internet.",
  alternates: { canonical: "/politique-de-confidentialite" },
};

export default function Confidentialite() {
  return (
    <LegalLayout title="Politique de confidentialité" path="/politique-de-confidentialite">
      <div>
        <h2>Responsable du traitement</h2>
        <p>
          {site.legalName} ({site.name}), {site.city} ({site.postalCode}). Contact : <a href={`mailto:${site.email}`}>{site.email}</a> –{" "}
          <a href={site.phoneHref}>{site.phone}</a>.
        </p>
      </div>
      <div>
        <h2>Données collectées</h2>
        <p>Lorsque vous utilisez le formulaire de demande de devis, nous collectons :</p>
        <ul>
          <li>vos nom et prénom, numéro de téléphone et adresse email ;</li>
          <li>la commune du chantier, le type de projet et sa description ;</li>
          <li>les photographies ou documents que vous choisissez de joindre.</li>
        </ul>
        <p>Seules les données nécessaires au traitement de votre demande sont demandées.</p>
      </div>
      <div>
        <h2>Finalité et base légale</h2>
        <p>
          Ces données sont utilisées uniquement pour répondre à votre demande, établir un devis et vous recontacter au sujet de votre projet.
          Le traitement repose sur votre consentement, exprimé en cochant la case prévue à cet effet, et sur les mesures précontractuelles
          prises à votre demande.
        </p>
      </div>
      <div>
        <h2>Destinataires</h2>
        <p>
          Vos données sont destinées exclusivement à {site.name}. Elles ne sont ni vendues, ni cédées, ni louées à des tiers. Le message issu
          du formulaire est acheminé par un prestataire technique d&apos;envoi d&apos;emails, qui agit en qualité de sous-traitant et ne
          peut les utiliser à d&apos;autres fins.
        </p>
      </div>
      <div>
        <h2>Durée de conservation</h2>
        <p>
          Les demandes qui n&apos;aboutissent pas à une relation commerciale sont conservées au maximum 3 ans à compter du dernier contact,
          conformément aux recommandations de la CNIL. Les données liées à un chantier réalisé sont conservées pendant la durée nécessaire au
          respect de nos obligations légales.
        </p>
      </div>
      <div>
        <h2>Sécurité</h2>
        <p>
          Le formulaire est transmis via une connexion chiffrée (HTTPS). Les données saisies sont contrôlées côté serveur et ne sont pas
          stockées sur le site : elles sont uniquement transmises par email à l&apos;entreprise.
        </p>
      </div>
      <div>
        <h2>Vos droits</h2>
        <p>
          Conformément au Règlement général sur la protection des données (RGPD) et à la loi Informatique et Libertés, vous disposez
          d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de limitation, d&apos;opposition et de portabilité de vos
          données, ainsi que du droit de retirer votre consentement à tout moment. Pour exercer ces droits, écrivez-nous à{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <p>
          Vous pouvez également introduire une réclamation auprès de la CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>).
        </p>
      </div>
      <div>
        <h2>Cookies</h2>
        <p>
          Ce site ne dépose aucun cookie publicitaire ni traceur de mesure d&apos;audience. Aucun bandeau de consentement n&apos;est donc
          nécessaire.
        </p>
      </div>
    </LegalLayout>
  );
}
