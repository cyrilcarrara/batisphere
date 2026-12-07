import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Gallery } from "@/components/Gallery";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/Button";
import { photos, byId } from "@/lib/gallery";
import { services } from "@/lib/services";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nos réalisations – Maçonnerie, rénovation et piscines dans le Vaucluse | La Bâtisphère",
  description:
    "Découvrez en photos les réalisations de La Bâtisphère : constructions, rénovations de bâtiments anciens, piscines et aménagements extérieurs dans le Vaucluse.",
  alternates: { canonical: "/realisations" },
  openGraph: { url: "/realisations" },
};

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Nos réalisations"
        lead="Constructions, rénovations de bâtiments anciens et aménagements extérieurs : parcourez une sélection de nos chantiers dans le Vaucluse."
        image={byId("piscine-palmiers").src}
        imageAlt={byId("piscine-palmiers").alt}
        imagePosition="center 70%"
        breadcrumb={[{ name: "Réalisations", path: "/realisations" }]}
        compact
      />
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-normal sm:text-4xl">Chaque projet est réalisé avec soin.</h2>
              <p className="mt-4 text-lg text-muted">
                Filtrez par type de travaux et cliquez sur une photo pour l&apos;afficher en grand format. Toutes les photographies présentées
                sont issues de chantiers de La Bâtisphère.
              </p>
            </div>
          </div>
          <Gallery photos={photos} filters />
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-mist p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="font-display text-2xl">Vous avez un projet en tête ?</p>
              <p className="mt-2 text-muted">
                En savoir plus :{" "}
                {services.map((s, i) => (
                  <span key={s.slug}>
                    <Link href={`/prestations/${s.slug}`} className="underline underline-offset-4 hover:text-terracotta-dark">{s.title.toLowerCase()}</Link>
                    {i < services.length - 1 ? ", " : "."}
                  </span>
                ))}
              </p>
            </div>
            <Button href="/contact" className="shrink-0">Demander un devis</Button>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
