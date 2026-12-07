import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { JsonLd } from "@/components/JsonLd";
import { GoogleRatingBadge } from "@/components/GoogleReviews";
import { CheckIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { byId } from "@/lib/gallery";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & devis gratuit – Maçon à Mazan (84) | La Bâtisphère",
  description:
    "Demandez votre devis gratuit à La Bâtisphère, maçon à Mazan : construction, rénovation et aménagement extérieur dans le Ventoux, le Luberon et le Grand Avignon. Tél. 07 77 78 05 25.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

const faq = [
  {
    q: "Le devis est-il gratuit ?",
    a: "Oui. Le devis et le déplacement sont gratuits et sans engagement. Décrivez-nous votre projet via le formulaire ou par téléphone.",
  },
  {
    q: "Dans quels secteurs intervenez-vous ?",
    a: "Basés à Mazan, nous intervenons dans le secteur du Mont Ventoux, du Luberon et du Grand Avignon, ainsi que dans les communes environnantes du Vaucluse.",
  },
  {
    q: "Quels types de travaux réalisez-vous ?",
    a: "Nous réalisons des constructions sur mesure, des rénovations de bâtiments anciens et des aménagements extérieurs (piscines, terrasses, murs en pierre, moquettes de marbre), en gros œuvre comme en second œuvre.",
  },
  {
    q: "Quelles informations préparer pour ma demande ?",
    a: "La commune du chantier, la nature des travaux et, si possible, quelques photos ou plans. Ces éléments nous permettent de mieux comprendre votre projet dès le premier échange.",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <PageHero
        eyebrow="Contact & devis"
        title="Parlons de votre projet"
        lead="Un projet de construction, de rénovation ou d'aménagement extérieur ? Décrivez-le en quelques lignes : le devis est gratuit."
        image={byId("terrasse-couverte").src}
        imageAlt={byId("terrasse-couverte").alt}
        breadcrumb={[{ name: "Contact", path: "/contact" }]}
        compact
      />

      <section className="bg-mist py-16 sm:py-24">
        <div className="container-x grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[1.75rem] bg-anthracite p-8 text-cream sm:p-10">
              <p className="eyebrow eyebrow-light">Le plus rapide</p>
              <p className="mt-4 font-display text-2xl">Appelez-nous directement</p>
              <a href={site.phoneHref} className="mt-5 flex items-center gap-4 text-3xl font-semibold text-white sm:text-[2rem]">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-terracotta">
                  <PhoneIcon width={24} height={24} />
                </span>
                {site.phone}
              </a>
            </div>

            <ul className="space-y-px overflow-hidden rounded-[1.75rem] bg-anthracite/10">
              <li className="flex gap-4 bg-white p-6">
                <MailIcon className="mt-0.5 shrink-0 text-terracotta" />
                <div>
                  <p className="text-sm text-muted">Email</p>
                  <a href={`mailto:${site.email}`} className="font-semibold break-all hover:text-terracotta-dark">{site.email}</a>
                </div>
              </li>
              <li className="flex gap-4 bg-white p-6">
                <PinIcon className="mt-0.5 shrink-0 text-terracotta" />
                <div>
                  <p className="text-sm text-muted">Localisation</p>
                  <p className="font-semibold">Mazan, Vaucluse ({site.postalCode})</p>
                </div>
              </li>
              <li className="flex gap-4 bg-white p-6">
                <CheckIcon className="mt-0.5 shrink-0 text-terracotta" />
                <div>
                  <p className="text-sm text-muted">Zone d&apos;intervention</p>
                  <p className="font-semibold">Mont Ventoux · Luberon · Grand Avignon</p>
                  <p className="text-sm text-muted">et communes environnantes du Vaucluse</p>
                </div>
              </li>
            </ul>

            <div className="rounded-[1.75rem] bg-white p-6 sm:p-8">
              <p className="font-semibold">Pourquoi nous contacter ?</p>
              <ul className="mt-4 space-y-3 text-[0.95rem]">
                {["Devis et déplacement gratuits", "Un accompagnement personnalisé", "Des solutions adaptées à votre projet"].map((t) => (
                  <li key={t} className="flex gap-3">
                    <CheckIcon width={20} height={20} className="shrink-0 text-terracotta" /> {t}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <GoogleRatingBadge />
              </div>
            </div>
          </aside>

          <div>
            <QuoteForm />
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Questions fréquentes</p>
            <h2 className="mt-4 text-4xl font-normal">Vos questions, nos réponses.</h2>
          </div>
          <div className="divide-y divide-anthracite/15 border-y border-anthracite/15">
            {faq.map((f) => (
              <details key={f.q} className="group py-2">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-anthracite/20 text-xl transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="pb-5 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
