import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";
import { Gallery } from "@/components/Gallery";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { JsonLd, businessId } from "@/components/JsonLd";
import { ArrowIcon, CheckIcon, PhoneIcon } from "@/components/Icons";
import { getService, services } from "@/lib/services";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  const path = `/prestations/${s.slug}`;
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: path },
    openGraph: { url: path, title: s.metaTitle, description: s.metaDescription, images: [{ url: s.hero.src, alt: s.heroAlt }] },
  };
}

const steps = [
  { t: "Premier échange", d: "Vous nous présentez votre projet par téléphone ou via le formulaire de devis." },
  { t: "Étude et devis gratuit", d: "Nous étudions vos besoins et vous remettons une proposition claire." },
  { t: "Réalisation", d: "Le chantier est mené avec soin, en restant à votre écoute à chaque étape." },
  { t: "Finitions", d: "Nous portons une attention particulière aux détails jusqu'à la fin des travaux." },
];

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const path = `/prestations/${s.slug}`;
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.h1,
          serviceType: s.title,
          description: s.metaDescription,
          url: `${site.url}${path}`,
          provider: { "@id": businessId },
          areaServed: ["Vaucluse", "Mont Ventoux", "Luberon", "Grand Avignon"].map((name) => ({ "@type": "Place", name })),
        }}
      />
      <PageHero
        eyebrow={s.title}
        title={s.h1}
        lead={s.lead}
        image={s.hero}
        imageAlt={s.heroAlt}
        breadcrumb={[
          { name: "Nos prestations", path: "/prestations" },
          { name: s.title, path },
        ]}
      >
        <Button href={`/contact?projet=${s.category}`}>
          Demander un devis <ArrowIcon width={18} height={18} className="transition-transform group-hover:translate-x-1" />
        </Button>
        <Button href={site.phoneHref} variant="outline-light">
          <PhoneIcon width={18} height={18} /> {site.phone}
        </Button>
      </PageHero>

      {/* Description */}
      <section className="py-24 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Notre approche</p>
            <h2 className="mt-4 text-4xl font-normal sm:text-5xl">{s.title} : un projet pensé pour vous.</h2>
            <div className="prose-site mt-8 text-lg text-muted">
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <aside className="rounded-[1.75rem] bg-white p-8 sm:p-10 lg:sticky lg:top-28">
              <h3 className="font-sans text-xs font-bold tracking-[0.2em] text-terracotta-dark uppercase">Nous intervenons pour</h3>
              <ul className="mt-6 space-y-4">
                {s.scope.map((item) => (
                  <li key={item} className="flex items-start gap-3 border-b border-anthracite/10 pb-4 last:border-0 last:pb-0">
                    <CheckIcon width={20} height={20} className="mt-0.5 shrink-0 text-terracotta" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button href={`/contact?projet=${s.category}`} className="mt-8 w-full">Obtenir mon devis gratuit</Button>
              <p className="mt-4 text-center text-sm text-muted">
                ou <a href={site.phoneHref} className="font-semibold text-anthracite">{site.phone}</a>
              </p>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* Avantages */}
      <section className="bg-mist py-24 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Les avantages" title="Ce que nous vous apportons." />
          </Reveal>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {s.benefits.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 100} className="rounded-[1.5rem] bg-cream p-8 sm:p-9">
                <span className="font-display text-5xl font-light text-terracotta">0{i + 1}</span>
                <h3 className="mt-6 text-2xl font-normal">{b.title}</h3>
                <p className="mt-3 text-muted">{b.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Déroulement */}
      <section className="py-24 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Votre projet, étape par étape" title="Un déroulement simple et transparent." />
          </Reveal>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-[1.5rem] border border-anthracite/10 bg-anthracite/10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((st, i) => (
              <li key={st.t} className="bg-cream p-8">
                <span className="text-sm font-bold text-terracotta-dark">Étape {i + 1}</span>
                <h3 className="mt-3 text-xl font-normal">{st.t}</h3>
                <p className="mt-2 text-[0.95rem] text-muted">{st.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Galerie */}
      <section className="bg-white py-24 sm:py-28">
        <div className="container-x">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Réalisations" title={`Nos chantiers en ${s.title.toLowerCase()}.`} intro="Photographies de chantiers réalisés par La Bâtisphère." />
            <Button href="/realisations" variant="outline" className="shrink-0 self-start lg:self-auto">Toutes les réalisations</Button>
          </Reveal>
          <Reveal className="mt-12">
            <Gallery photos={s.gallery} />
          </Reveal>
        </div>
      </section>

      {/* Autres prestations */}
      <section className="py-24 sm:py-28">
        <div className="container-x">
          <h2 className="text-3xl font-normal sm:text-4xl">Découvrez aussi nos autres prestations</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {others.map((o) => (
              <Link key={o.slug} href={`/prestations/${o.slug}`} className="group relative isolate flex min-h-64 items-end overflow-hidden rounded-[1.5rem] p-8 text-white">
                <Image src={o.cardImage.src} alt="" fill placeholder="blur" sizes="(min-width: 768px) 50vw, 100vw" className="-z-20 object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-105" />
                <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 to-black/10" />
                <span className="flex w-full items-center justify-between gap-4">
                  <span className="font-display text-2xl sm:text-3xl">{o.title}</span>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/20 backdrop-blur transition-colors group-hover:bg-terracotta">
                    <ArrowIcon width={18} height={18} />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={`Un projet de ${s.title.toLowerCase()} ?`} />
    </>
  );
}
