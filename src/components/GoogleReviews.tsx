import { site } from "@/lib/site";
import { StarIcon } from "./Icons";

/** Avis publiés sur la fiche Google de l'entreprise (reproduits tels quels). */
const reviews = [
  {
    author: "Pénélope",
    when: "Visité en septembre 2025",
    text: "Anthony est intervenu dans la rénovation de notre salle de bain avec son collègue Kevin. Nous sommes ravis de l'intervention réalisée et des explications…",
  },
  {
    author: "patricia marty",
    when: "Avis Google",
    text: "Très bonne expérience avec cet artisan et son équipe. Délais respectés.",
  },
];

export function Stars({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 text-[#E3A33B] ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} width={16} height={16} />
      ))}
    </span>
  );
}

export function GoogleRatingBadge({ light = false }: { light?: boolean }) {
  return (
    <a
      href={site.googleMapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 rounded-full px-4 py-2 text-sm transition-colors ${
        light ? "bg-white/10 text-white backdrop-blur hover:bg-white/20" : "bg-white text-anthracite hover:bg-mist"
      }`}
      aria-label={`Note Google : ${site.googleRating.value} sur 5, ${site.googleRating.count} avis – voir la fiche Google`}
    >
      <span className="font-semibold">{site.googleRating.value}</span>
      <Stars />
      <span className={light ? "text-white/75" : "text-muted"}>{site.googleRating.count} avis Google</span>
    </a>
  );
}

export function GoogleReviews() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {reviews.map((r) => (
        <figure key={r.author} className="flex flex-col rounded-[1.5rem] bg-white p-7 sm:p-9">
          <Stars />
          <blockquote className="mt-5 flex-1 font-display text-xl leading-snug font-light sm:text-[1.4rem]">
            « {r.text} »
          </blockquote>
          <figcaption className="mt-6 flex items-center justify-between gap-4 text-sm text-muted">
            <span>
              <span className="font-semibold text-anthracite">{r.author}</span> · {r.when}
            </span>
            <span className="font-semibold">Google</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
