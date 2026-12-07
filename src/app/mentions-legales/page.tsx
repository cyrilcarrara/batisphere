import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout, Todo } from "@/components/LegalLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales | La Bâtisphère",
  description: "Mentions légales du site de La Bâtisphère, entreprise de maçonnerie à Mazan (Vaucluse).",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: true, follow: true },
};

export default function MentionsLegales() {
  return (
    <LegalLayout title="Mentions légales" path="/mentions-legales">
      <div>
        <h2>Éditeur du site</h2>
        <p>
          <strong>{site.legalName}</strong>, exerçant sous le nom commercial <strong>{site.name}</strong>
          <br />
          {site.city} ({site.postalCode}), {site.department} – France
          <br />
          Téléphone : <a href={site.phoneHref}>{site.phone}</a>
          <br />
          Email : <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />
          SIRET : <Todo>à compléter</Todo>
          <br />
          Adresse du siège : <Todo>à compléter</Todo>
        </p>
        <p>Directeur de la publication : Antony Girardin.</p>
      </div>
      <div>
        <h2>Hébergement</h2>
        <p>
          Hébergeur : <Todo>nom, adresse et téléphone de l&apos;hébergeur à compléter lors de la mise en ligne</Todo>
        </p>
      </div>
      <div>
        <h2>Propriété intellectuelle</h2>
        <p>
          L&apos;ensemble des contenus de ce site (textes, photographies, logo, éléments graphiques) est la propriété de {site.name} ou fait
          l&apos;objet d&apos;une autorisation d&apos;utilisation. Toute reproduction, représentation ou diffusion, totale ou partielle, sans
          autorisation écrite préalable est interdite.
        </p>
        <p>Les photographies de réalisations présentées sur ce site sont issues de chantiers de {site.name}.</p>
      </div>
      <div>
        <h2>Données personnelles</h2>
        <p>
          Les informations transmises via le formulaire de demande de devis sont traitées conformément à notre{" "}
          <Link href="/politique-de-confidentialite">politique de confidentialité</Link>.
        </p>
      </div>
      <div>
        <h2>Cookies</h2>
        <p>Ce site n&apos;utilise aucun cookie publicitaire ni outil de mesure d&apos;audience déposant des traceurs.</p>
      </div>
      <div>
        <h2>Responsabilité</h2>
        <p>
          {site.name} s&apos;efforce d&apos;assurer l&apos;exactitude des informations diffusées sur ce site, sans pouvoir garantir leur
          exhaustivité. Les informations présentées ne constituent pas un engagement contractuel : seul le devis signé fait foi.
        </p>
      </div>
    </LegalLayout>
  );
}
