import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd, breadcrumbSchema } from "./JsonLd";

type Props = {
  title: ReactNode;
  eyebrow?: string;
  lead?: ReactNode;
  image?: StaticImageData;
  imageAlt?: string;
  imagePosition?: string;
  breadcrumb: { name: string; path: string }[];
  children?: ReactNode;
  compact?: boolean;
};

export function PageHero({ title, eyebrow, lead, image, imageAlt = "", imagePosition = "center", breadcrumb, children, compact }: Props) {
  const crumbs = [{ name: "Accueil", path: "/" }, ...breadcrumb];
  return (
    <section className={`relative isolate flex items-end overflow-hidden bg-anthracite text-white ${compact ? "min-h-[46vh] sm:min-h-[420px]" : "min-h-[72vh] sm:min-h-[560px]"}`}>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      {image && (
        <>
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="animate-hero-zoom -z-20 object-cover"
            style={{ objectPosition: imagePosition }}
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/45 to-black/35" />
        </>
      )}
      <div className="container-x pt-40 pb-14 sm:pb-20">
        <nav aria-label="Fil d'Ariane" className="animate-fade-up mb-6 text-sm text-white/70">
          <ol className="flex flex-wrap items-center gap-2">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="text-white">{c.name}</span>
                ) : (
                  <Link href={c.path} className="hover:text-white">{c.name}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className="eyebrow eyebrow-light animate-fade-up">{eyebrow}</p>}
        <h1 className="animate-fade-up mt-4 max-w-4xl text-[2.5rem] font-light sm:text-6xl lg:text-7xl" style={{ animationDelay: "80ms" }}>
          {title}
        </h1>
        {lead && (
          <p className="animate-fade-up mt-6 max-w-2xl text-lg text-white/85 sm:text-xl" style={{ animationDelay: "160ms" }}>
            {lead}
          </p>
        )}
        {children && (
          <div className="animate-fade-up mt-9 flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
