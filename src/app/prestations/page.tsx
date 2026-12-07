import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon, CheckIcon } from "@/components/Icons";
import { services } from "@/lib/services";
import { byId } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Nos prestations de maçonnerie dans le Vaucluse | La Bâtisphère",
  description:
    "Construction sur mesure, rénovation de bâtiments anciens et aménagement extérieur : découvrez les prestations de La Bâtisphère, maçon à Mazan, dans le Ventoux, le Luberon et le Grand Avignon.",
  alternates: { canonical: "/prestations" },
  openGraph: { url: "/prestations" },
};

export default function PrestationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos prestations"
        title="Maçonnerie, construction et rénovation dans le Vaucluse"
        lead="Trois domaines d'expertise pour accompagner vos projets, du gros œuvre aux finitions."
        image={byId("toiture").src}
        imageAlt={byId("toiture").alt}
        breadcrumb={[{ name: "Nos prestations", path: "/prestations" }]}
      >
        <Button href="/contact">Demander un devis gratuit</Button>
      </PageHero>

      <section className="py-24 sm:py-32">
        <div className="container-x space-y-24 sm:space-y-32">
          {services.map((s, i) => (
            <Reveal key={s.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <Link
                href={`/prestations/${s.slug}`}
                className={`group relative block aspect-[4/3] overflow-hidden rounded-[2rem] ${i % 2 ? "lg:order-2" : ""}`}
                tabIndex={-1}
                aria-hidden="true"
              >
                <Image src={s.hero} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.04]" />
              </Link>
              <div>
                <p className="eyebrow">0{i + 1} · Prestation</p>
                <h2 className="mt-4 text-4xl font-normal sm:text-5xl">
                  <Link href={`/prestations/${s.slug}`} className="transition-colors hover:text-terracotta-dark">{s.title}</Link>
                </h2>
                <p className="mt-5 text-lg text-muted">{s.lead}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {s.scope.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckIcon width={20} height={20} className="mt-0.5 shrink-0 text-terracotta" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Button href={`/prestations/${s.slug}`} variant="dark">
                    Découvrir <ArrowIcon width={18} height={18} className="transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button href="/contact" variant="outline">Demander un devis</Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
