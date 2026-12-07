import { site } from "@/lib/site";
import { services } from "@/lib/services";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const businessId = `${site.url}/#entreprise`;

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": businessId,
    name: site.name,
    legalName: site.legalName,
    description:
      "Entreprise de maçonnerie à Mazan (Vaucluse) : construction sur mesure, rénovation de bâtiments anciens et aménagement extérieur.",
    url: site.url,
    telephone: site.phoneIntl,
    email: site.email,
    image: `${site.url}/opengraph-image.jpg`,
    logo: `${site.url}/icon.svg`,
    priceRange: "Sur devis",
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      postalCode: site.postalCode,
      addressRegion: site.department,
      addressCountry: "FR",
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    areaServed: [
      { "@type": "Place", name: "Mont Ventoux" },
      { "@type": "Place", name: "Luberon" },
      { "@type": "Place", name: "Grand Avignon" },
      { "@type": "AdministrativeArea", name: "Vaucluse" },
    ],
    knowsAbout: ["Maçonnerie", "Construction", "Rénovation de bâtiments anciens", "Aménagement extérieur", "Piscines"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Prestations",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: `${site.url}/prestations/${s.slug}` },
      })),
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}
