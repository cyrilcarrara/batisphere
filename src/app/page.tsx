import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { Gallery } from "@/components/Gallery";
import { ZoneMap } from "@/components/ZoneMap";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { GoogleRatingBadge, GoogleReviews } from "@/components/GoogleReviews";
import { ArrowIcon, CheckIcon, DetailIcon, HandshakeIcon, MountainIcon, PinIcon, PlanIcon } from "@/components/Icons";
import { services } from "@/lib/services";
import { byId, photos } from "@/lib/gallery";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Maçon à Mazan (84) – Construction, rénovation & aménagement extérieur | La Bâtisphère",
  description:
    "La Bâtisphère, entreprise de maçonnerie à Mazan dans le Vaucluse : construction sur mesure, rénovation de bâtiments anciens et aménagement extérieur dans le Ventoux, le Luberon et le Grand Avignon. Devis gratuit.",
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: "La Bâtisphère – Maçon à Mazan, Vaucluse" },
};

const hero = byId("piscine-mas");

const values = [
  { title: "Le soin des finitions", text: "Chaque détail compte : nous portons la même exigence aux finitions qu'au gros œuvre." },
  { title: "Un accompagnement personnalisé", text: "Un interlocuteur à votre écoute, du premier échange jusqu'à la fin du chantier." },
  { title: "Des projets adaptés à vos besoins", text: "Vos envies, votre budget et votre terrain guident chacune de nos propositions." },
  { title: "Le respect du bâti ancien", text: "Pierre, poutres, tomettes : nous préservons l'identité des bâtiments anciens." },
];

const reasons = [
  { icon: HandshakeIcon, title: "Un accompagnement personnalisé", text: "Nous prenons le temps de comprendre votre projet et restons disponibles pour répondre à vos questions." },
  { icon: DetailIcon, title: "Une attention particulière aux détails", text: "Créativité et souci du détail guident chaque réalisation, de la structure aux finitions." },
  { icon: PlanIcon, title: "Des projets adaptés à vos besoins", text: "Pas de solution standard : chaque projet est pensé pour votre maison et votre façon de vivre." },
  { icon: MountainIcon, title: "Une implantation locale", text: "Basés à Mazan, nous connaissons le bâti, les matériaux et les paysages du Vaucluse." },
];

const homeGallery = ["piscine-mas", "salon", "baie", "sdb-baignoire", "piscine-plage", "cuisine", "batiment-menuiseries", "mur-pierre"].map(byId);

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-anthracite text-white">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="animate-hero-zoom -z-20 object-cover object-[50%_62%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/40 to-black/45" />
        <div className="container-x pt-36 pb-28 sm:pb-24 lg:pb-28">
          <div className="max-w-4xl">
            <p className="eyebrow eyebrow-light animate-fade-up">Maçon à Mazan · Vaucluse</p>
            <h1
              className="animate-fade-up mt-5 text-[2.65rem] leading-[1.04] font-light sm:text-6xl lg:text-[5.4rem]"
              style={{ animationDelay: "100ms" }}
            >
              Construire, rénover et <em className="font-normal text-stone not-italic sm:italic">sublimer</em> vos espaces de vie.
            </h1>
            <p className="animate-fade-up mt-7 max-w-2xl text-lg text-white/85 sm:text-xl" style={{ animationDelay: "200ms" }}>
              La Bâtisphère, votre partenaire pour vos projets de construction, de rénovation et d&apos;aménagement extérieur dans le Vaucluse.
            </p>
            <div className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "300ms" }}>
              <Button href="/contact">
                Demander un devis <ArrowIcon width={18} height={18} className="transition-transform group-hover:translate-x-1" />
              </Button>
              <Button href="/realisations" variant="outline-light">
                Découvrir nos réalisations
              </Button>
            </div>
            <div className="animate-fade-up mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6" style={{ animationDelay: "400ms" }}>
              <p className="inline-flex items-start gap-2.5 text-[0.95rem] text-white/80">
                <PinIcon width={18} height={18} className="mt-0.5 shrink-0 text-stone" />
                Basés à Mazan, nous intervenons dans le Ventoux, le Luberon et le Grand Avignon.
              </p>
              <GoogleRatingBadge light />
            </div>
          </div>
        </div>
      </section>

      {/* BANDEAU DE RÉASSURANCE */}
      <section aria-label="Nos engagements" className="border-b border-anthracite/10 bg-white">
        <ul className="container-x grid grid-cols-2 gap-x-6 gap-y-5 py-7 text-[0.95rem] font-medium lg:grid-cols-4">
          {["Devis gratuit", "Gros œuvre et second œuvre", "Accompagnement personnalisé", "Ventoux · Luberon · Grand Avignon"].map((t) => (
            <li key={t} className="flex items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-terracotta/10 text-terracotta">
                <CheckIcon width={16} height={16} />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </section>

      {/* PRÉSENTATION */}
      <section className="py-24 sm:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image src={byId("batiment-menuiseries").src} alt={byId("batiment-menuiseries").alt} fill placeholder="blur" sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -right-3 -bottom-8 hidden w-[46%] overflow-hidden rounded-[1.5rem] border-[6px] border-cream sm:block lg:-right-10">
              <div className="relative aspect-[4/5]">
                <Image src={byId("couloir").src} alt={byId("couloir").alt} fill placeholder="blur" sizes="25vw" className="object-cover" />
              </div>
            </div>
          </Reveal>
          <Reveal className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="La Bâtisphère"
              title="Le savoir-faire au service de vos projets."
              intro={
                <div className="prose-site">
                  <p>
                    Implantée à Mazan, La Bâtisphère est née d&apos;une passion : la création d&apos;espaces de vie. Construction, rénovation,
                    aménagement extérieur : nous transformons vos lieux de vie pour qu&apos;ils reflètent votre style et votre personnalité.
                  </p>
                  <p>Chaque projet est réalisé avec soin, créativité et souci du détail.</p>
                </div>
              }
            />
            <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {values.map((v) => (
                <li key={v.title} className="border-t border-anthracite/15 pt-5">
                  <h3 className="font-sans text-base font-bold">{v.title}</h3>
                  <p className="mt-2 text-[0.95rem] text-muted">{v.text}</p>
                </li>
              ))}
            </ul>
            <Link href="/a-propos" className="mt-10 inline-flex items-center gap-2 font-semibold text-terracotta-dark hover:gap-3 transition-all">
              En savoir plus sur La Bâtisphère <ArrowIcon width={18} height={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* PRESTATIONS */}
      <section className="bg-mist py-24 sm:py-32" id="prestations">
        <div className="container-x">
          <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Nos prestations"
              title="Trois savoir-faire, une même exigence."
              intro="Construction sur mesure, rénovation de bâtiments anciens et aménagement extérieur : des projets menés avec rigueur dans tout le Vaucluse."
            />
            <Button href="/prestations" variant="outline" className="shrink-0 self-start lg:self-auto">
              Toutes nos prestations
            </Button>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 120} className={i === 2 ? "md:col-span-2 lg:col-span-1" : ""}>
                <ServiceCard service={s} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RÉALISATIONS */}
      <section className="py-24 sm:py-32">
        <div className="container-x">
          <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Nos réalisations"
              title="Nos chantiers parlent pour nous."
              intro="Piscines, bâtisses en pierre, salles de bain, intérieurs rénovés : un aperçu de projets réalisés par La Bâtisphère."
            />
            <Button href="/realisations" variant="dark" className="shrink-0 self-start lg:self-auto">
              Voir les {photos.length} photos <ArrowIcon width={18} height={18} />
            </Button>
          </Reveal>
          <Reveal className="mt-14">
            <Gallery photos={homeGallery} />
          </Reveal>
        </div>
      </section>

      {/* POURQUOI NOUS CHOISIR */}
      <section className="relative overflow-hidden bg-anthracite py-24 text-cream sm:py-32">
        <div className="container-x">
          <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-20">
            <SectionHeading light eyebrow="Pourquoi nous choisir ?" title="Un artisan engagé à vos côtés." />
            <p className="max-w-xl text-lg text-cream/75">
              Confier ses travaux est une décision importante. Voici ce qui guide notre façon de travailler, sur chaque chantier.
            </p>
          </Reveal>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 100} className="bg-anthracite p-8 sm:p-9">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-stone/30 text-stone">
                  <r.icon width={26} height={26} />
                </span>
                <h3 className="mt-7 text-[1.55rem] font-normal">{r.title}</h3>
                <p className="mt-3 text-cream/70">{r.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* AVIS */}
      <section className="bg-mist py-24 sm:py-28">
        <div className="container-x">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Ils nous ont fait confiance" title="Ce que disent nos clients." />
            <GoogleRatingBadge />
          </Reveal>
          <Reveal className="mt-12">
            <GoogleReviews />
          </Reveal>
        </div>
      </section>

      {/* ZONE D'INTERVENTION */}
      <section className="py-24 sm:py-32" id="zone">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Zone d'intervention"
              title="Votre artisan dans le Ventoux, le Luberon et le Grand Avignon."
              intro={
                <div className="prose-site">
                  <p>
                    Notre entreprise de maçonnerie est implantée à <strong className="font-semibold text-anthracite">Mazan</strong>, au cœur du
                    Vaucluse, entre Carpentras et le pied du Mont Ventoux. Depuis ce point d&apos;ancrage, nous intervenons pour vos travaux de
                    construction, de rénovation et d&apos;aménagement extérieur dans les communes alentour.
                  </p>
                </div>
              }
            />
            <ul className="mt-10 space-y-4">
              {[
                { t: "Mont Ventoux", d: "Mazan, Carpentras, Bédoin, Malaucène et les villages du piémont." },
                { t: "Luberon", d: "Gordes, Apt, Cavaillon et les villages du Luberon." },
                { t: "Grand Avignon", d: "Avignon et les communes de l'agglomération." },
              ].map((z) => (
                <li key={z.t} className="flex gap-4 rounded-2xl bg-white p-5">
                  <PinIcon width={22} height={22} className="mt-0.5 shrink-0 text-terracotta" />
                  <div>
                    <h3 className="font-sans text-base font-bold">{z.t}</h3>
                    <p className="text-[0.95rem] text-muted">{z.d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.95rem] text-muted">
              Votre commune n&apos;est pas citée ? Appelez-nous au{" "}
              <a href={site.phoneHref} className="font-semibold text-anthracite underline underline-offset-4">{site.phone}</a> : nous étudierons votre
              demande.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="overflow-hidden rounded-[2rem] border border-anthracite/10 bg-mist p-3 sm:p-4">
              <ZoneMap />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />

    </>
  );
}
