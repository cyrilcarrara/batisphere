import type { StaticImageData } from "next/image";
import { byId, type Category, type Photo, byCategory } from "./gallery";

export type Service = {
  slug: string;
  category: Category;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  cardText: string;
  hero: StaticImageData;
  heroAlt: string;
  cardImage: Photo;
  lead: string;
  paragraphs: string[];
  benefits: { title: string; text: string }[];
  scope: string[];
  gallery: Photo[];
};

export const services: Service[] = [
  {
    slug: "construction-sur-mesure-vaucluse",
    category: "construction",
    title: "Construction sur mesure",
    h1: "Construction sur mesure dans le Vaucluse",
    metaTitle: "Construction sur mesure dans le Vaucluse | Maçon à Mazan",
    metaDescription:
      "Maison, extension, annexe ou garage : La Bâtisphère, maçon basé à Mazan, réalise vos projets de construction sur mesure dans le Ventoux, le Luberon et le Grand Avignon. Devis gratuit.",
    cardText:
      "Donnez vie à vos projets de construction grâce à un accompagnement adapté à vos envies et à vos besoins.",
    hero: byId("batiment-menuiseries").src,
    heroAlt: byId("batiment-menuiseries").alt,
    cardImage: byId("baie"),
    lead:
      "Concevoir et bâtir un projet qui vous ressemble, en accord total avec vos besoins, vos goûts et votre terrain.",
    paragraphs: [
      "Construire, c'est donner forme à un projet de vie. Chez La Bâtisphère, chaque construction est pensée sur mesure : nous prenons le temps de comprendre vos envies, votre budget et les contraintes de votre terrain avant d'engager le moindre travail.",
      "Du gros œuvre au second œuvre, nous vous accompagnons pour concrétiser votre maison, votre extension ou vos annexes avec rigueur et professionnalisme, en privilégiant des volumes et des matériaux qui s'intègrent naturellement aux paysages du Vaucluse.",
    ],
    benefits: [
      { title: "Réalisation sur mesure", text: "Un projet construit autour de vos besoins, pas d'un modèle standard." },
      { title: "Conception personnalisée", text: "Des choix de volumes, de matériaux et de finitions discutés avec vous." },
      { title: "Rigueur et professionnalisme", text: "Un chantier mené avec méthode, de l'implantation aux finitions." },
    ],
    scope: [
      "Maisons individuelles",
      "Extensions et agrandissements",
      "Annexes et garages",
      "Gros œuvre et second œuvre",
    ],
    gallery: byCategory("construction"),
  },
  {
    slug: "renovation-batiment-ancien-vaucluse",
    category: "renovation",
    title: "Rénovation de bâtiments anciens",
    h1: "Rénovation de bâtiments anciens dans le Vaucluse",
    metaTitle: "Rénovation de maison ancienne dans le Vaucluse | La Bâtisphère",
    metaDescription:
      "Mas, bastide, maison de village : La Bâtisphère rénove vos bâtiments anciens dans le Vaucluse en préservant leur charme et leur authenticité. Maçon à Mazan, devis gratuit.",
    cardText:
      "Redonnez tout leur caractère à vos bâtiments anciens en conciliant authenticité, rénovation et modernité.",
    hero: byId("interieur-pierre").src,
    heroAlt: byId("interieur-pierre").alt,
    cardImage: byId("salon"),
    lead:
      "Préserver le charme et l'authenticité de votre bien tout en le modernisant pour lui offrir une seconde jeunesse.",
    paragraphs: [
      "La rénovation de bâtiments anciens est notre spécialité. Pierres apparentes, poutres, tomettes, carreaux de ciment : chaque bâtisse possède une histoire et des matériaux qui méritent d'être respectés.",
      "Nous conjuguons le savoir-faire traditionnel et les attentes d'aujourd'hui en matière de confort et d'usage, pour que votre maison retrouve son caractère tout en répondant à votre façon de vivre. Pièces de vie, salles de bain, cuisines, toitures : nous étudions chaque projet avec vous.",
    ],
    benefits: [
      { title: "Préservation du charme ancien", text: "Le respect des matériaux et de l'identité de votre bâtiment." },
      { title: "Modernisation maîtrisée", text: "Plus de confort et de lumière, sans dénaturer l'existant." },
      { title: "Spécialistes de la rénovation", text: "Une attention particulière portée à chaque détail et à chaque finition." },
    ],
    scope: [
      "Rénovation de mas, maisons de village et bâtisses",
      "Rénovation intérieure et pièces de vie",
      "Salles de bain et cuisines",
      "Gros œuvre et second œuvre",
    ],
    gallery: byCategory("renovation"),
  },
  {
    slug: "amenagement-exterieur-vaucluse",
    category: "exterieur",
    title: "Aménagement extérieur",
    h1: "Aménagement extérieur dans le Vaucluse",
    metaTitle: "Aménagement extérieur et piscine dans le Vaucluse | La Bâtisphère",
    metaDescription:
      "Piscines, terrasses, murs en pierre, moquettes de marbre : La Bâtisphère conçoit et réalise vos aménagements extérieurs dans le Ventoux, le Luberon et le Grand Avignon.",
    cardText:
      "Valorisez vos espaces extérieurs grâce à des aménagements pensés pour s'intégrer harmonieusement à votre environnement.",
    hero: byId("piscine-plage").src,
    heroAlt: byId("piscine-plage").alt,
    cardImage: byId("terrasse-bois"),
    lead:
      "Transformer votre extérieur en un véritable lieu de vie, parfaitement intégré à votre maison et au paysage.",
    paragraphs: [
      "En Provence, l'extérieur est une pièce de vie à part entière. Notre service d'aménagement extérieur transforme votre jardin en un véritable havre de paix, de la conception à la réalisation.",
      "Piscines, plages et terrasses, murs et murets en pierre, moquettes de marbre : nous créons des espaces extérieurs uniques et harmonieux, pensés pour s'accorder avec votre maison, votre terrain et la lumière du Vaucluse.",
    ],
    benefits: [
      { title: "Espaces extérieurs uniques", text: "Des aménagements conçus pour votre terrain et vos usages." },
      { title: "Harmonie avec l'environnement", text: "Des matériaux et des lignes qui respectent le paysage provençal." },
      { title: "Accompagnement personnalisé", text: "Un interlocuteur à votre écoute, de la conception à la réalisation." },
    ],
    scope: [
      "Piscines et plages de piscine",
      "Terrasses et dallages",
      "Murs et murets en pierre",
      "Moquettes de marbre",
    ],
    gallery: byCategory("exterieur"),
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
