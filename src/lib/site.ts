export const site = {
  name: "La Bâtisphère",
  legalName: "EIRL Antony Girardin",
  tagline: "Construire & Rénover",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.labatisphere.com").replace(/\/$/, ""),
  phone: "07 77 78 05 25",
  phoneHref: "tel:+33777780525",
  phoneIntl: "+33777780525",
  email: "labatisphere@outlook.fr",
  city: "Mazan",
  postalCode: "84380",
  department: "Vaucluse",
  region: "Provence-Alpes-Côte d'Azur",
  geo: { lat: 44.0562, lng: 5.1278 },
  areas: ["Mont Ventoux", "Luberon", "Grand Avignon"],
  googleRating: { value: "5,0", count: 2 },
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Eirl+Antony+Girardin+La+Batisph%C3%A8re+Mazan",
} as const;

export const nav = [
  { href: "/", label: "Accueil" },
  { href: "/prestations", label: "Nos prestations" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
] as const;
