import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { GoogleRatingBadge } from "@/components/GoogleReviews";
import { byId } from "@/lib/gallery";
import { services } from "@/lib/services";
import Link from "next/link";

export const metadata: Metadata = {
  title: "À propos – Entreprise de maçonnerie à Mazan (84) | La Bâtisphère",
  description:
    "Implantée à Mazan dans le Vaucluse, La Bâtisphère est une entreprise de maçonnerie fondée par passion pour la création d'espaces de vie : construction, rénovation et aménagement extérieur.",
  alternates: { canonical: "/a-propos" },
  openGraph: { url: "/a-propos" },
};

const pillars = [
  { t: "L'écoute", d: "Comprendre votre projet, vos contraintes et vos envies avant de proposer la moindre solution." },
  { t: "La passion du bâtiment", d: "Le goût du travail bien fait et des beaux matériaux, de la pierre aux finitions." },
  { t: "Le respect de l'existant", d: "Rénover en préservant le charme et l'authenticité des bâtiments anciens." },
  { t: "La qualité des réalisations", d: "Soin, créativité et souci du détail, à chaque étape du chantier." },
];

export default function AProposPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title="Une entreprise de maçonnerie née d'une passion"
        lead="Implantée à Mazan dans le Vaucluse, La Bâtisphère intervient dans le Ventoux, le Luberon et le Grand Avignon."
        image={byId("batiment-pierre").src}
        imageAlt={byId("batiment-pierre").alt}
        breadcrumb={[{ name: "À propos", path: "/a-propos" }]}
        compact
      />

      <section className="py-24 sm:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Notre histoire"
              title="Créer des espaces de vie qui vous ressemblent."
              intro={
                <div className="prose-site">
                  <p>
                    La Bâtisphère a été fondée par passion pour la création d&apos;espaces de vie. Construction, rénovation, aménagement
                    extérieur : notre entreprise s&apos;investit pleinement dans chacun de ces métiers.
                  </p>
                  <p>
                    Notre équipe met tout en œuvre pour transformer vos lieux de vie en espaces qui reflètent votre style et votre
                    personnalité. Gros œuvre ou second œuvre, maison neuve ou bâtisse ancienne, piscine ou terrasse : chaque projet est réalisé
                    avec soin, créativité et souci du détail.
                  </p>
                </div>
              }
            />
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href="/contact">Parlons de votre projet</Button>
              <GoogleRatingBadge />
            </div>
          </Reveal>
          <Reveal delay={120} className="grid grid-cols-2 gap-4">
            <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-[1.5rem]">
              <Image src={byId("sdb-verriere").src} alt={byId("sdb-verriere").alt} fill placeholder="blur" sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem]">
              <Image src={byId("piscine-mas").src} alt={byId("piscine-mas").alt} fill placeholder="blur" sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-anthracite py-24 text-cream sm:py-32">
        <div className="container-x">
          <Reveal>
            <SectionHeading light eyebrow="Notre philosophie" title="Ce qui nous anime au quotidien." />
          </Reveal>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 100} className="bg-anthracite p-8 sm:p-10">
                <span className="font-display text-4xl font-light text-stone">0{i + 1}</span>
                <h3 className="mt-6 text-2xl font-normal">{p.t}</h3>
                <p className="mt-3 text-cream/70">{p.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative order-2 aspect-[5/4] overflow-hidden rounded-[2rem] lg:order-1">
            <Image src={byId("carreaux-ciment").src} alt={byId("carreaux-ciment").alt} fill placeholder="blur" sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="La rénovation, notre spécialité"
              title="Préserver l'âme des bâtiments anciens."
              intro="Mas, bastides, maisons de village : le Vaucluse regorge de bâtisses de caractère. Nous les rénovons en préservant leur charme et leur authenticité, tout en leur apportant le confort d'aujourd'hui."
            />
            <ul className="mt-8 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/prestations/${s.slug}`} className="group flex items-center justify-between border-b border-anthracite/15 py-4 text-lg transition-colors hover:text-terracotta-dark">
                    {s.title}
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
