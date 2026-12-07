import type { StaticImageData } from "next/image";

import piscineMas from "@/assets/realisations/piscine-mas-pierre-vaucluse.webp";
import piscinePlage from "@/assets/realisations/piscine-carrelage-plage-beton.webp";
import piscinePalmiers from "@/assets/realisations/piscine-plage-dallage-palmiers.webp";
import piscineMuret from "@/assets/realisations/piscine-construction-muret-pierre.webp";
import terrasseBois from "@/assets/realisations/terrasse-bois-piscine-mur-pierre.webp";
import murPierre from "@/assets/realisations/mur-pierre-seche-terrasse-cypres.webp";
import terrasseCouverte from "@/assets/realisations/terrasse-couverte-dallage-pierre.webp";
import maisons from "@/assets/realisations/maisons-construction-allee-gravier.webp";
import garage from "@/assets/realisations/garage-construction-enduit.webp";
import baie from "@/assets/realisations/baie-vitree-encadrement-pierre.webp";
import fondations from "@/assets/realisations/fondations-construction-terrain.webp";
import batimentPierre from "@/assets/realisations/batiment-pierres-apparentes.webp";
import batimentMenuiseries from "@/assets/realisations/batiment-pierre-menuiseries-neuves.webp";
import toiture from "@/assets/realisations/toiture-tuiles-canal.webp";
import batisse from "@/assets/realisations/batisse-ancienne-chantier.webp";
import pieceBaies from "@/assets/realisations/piece-renovee-baies-vitrees.webp";
import interieurPoutres from "@/assets/realisations/renovation-interieur-poutres-dallage.webp";
import carreauxCiment from "@/assets/realisations/carreaux-ciment-renovation.webp";
import sdbVerriere from "@/assets/realisations/salle-de-bain-douche-verriere.webp";
import sdbCarrelage from "@/assets/realisations/salle-de-bain-carrelage-noir-blanc.webp";
import sdbBaignoire from "@/assets/realisations/salle-de-bain-baignoire-ilot.webp";
import salon from "@/assets/realisations/salon-tomettes-renovation.webp";
import couloir from "@/assets/realisations/couloir-tomettes-boiseries.webp";
import cuisine from "@/assets/realisations/cuisine-poutres-dallage-pierre.webp";
import murInterieur from "@/assets/realisations/interieur-murs-pierre-poutres.webp";

export type Category = "construction" | "renovation" | "exterieur";

export const categoryLabels: Record<Category, string> = {
  construction: "Construction",
  renovation: "Rénovation",
  exterieur: "Aménagement extérieur",
};

export type Photo = {
  id: string;
  src: StaticImageData;
  alt: string;
  category: Category;
};

/**
 * Photographies issues du portfolio de La Bâtisphère (labatisphere.com).
 * Les textes alternatifs décrivent uniquement ce qui est visible sur l'image.
 */
export const photos: Photo[] = [
  { id: "piscine-mas", src: piscineMas, category: "exterieur", alt: "Piscine bordée d'une plage minérale devant une bâtisse en pierre" },
  { id: "sdb-baignoire", src: sdbBaignoire, category: "renovation", alt: "Salle de bain avec baignoire îlot, robinetterie dorée et carrelage noir et blanc" },
  { id: "batiment-menuiseries", src: batimentMenuiseries, category: "construction", alt: "Bâtiment en pierres apparentes avec encadrements et menuiseries neuves" },
  { id: "cuisine", src: cuisine, category: "renovation", alt: "Cuisine sous poutres apparentes avec îlot central et sol en dallage de pierre" },
  { id: "piscine-plage", src: piscinePlage, category: "exterieur", alt: "Piscine à l'eau turquoise entourée d'une plage, face aux oliviers" },
  { id: "salon", src: salon, category: "renovation", alt: "Salon au sol en tomettes, murs vert profond et moulures" },
  { id: "baie", src: baie, category: "construction", alt: "Grande baie vitrée avec encadrement en pierre de taille" },
  { id: "mur-pierre", src: murPierre, category: "exterieur", alt: "Mur de soutènement en pierre et terrasse au pied d'un cyprès" },
  { id: "interieur-pierre", src: murInterieur, category: "renovation", alt: "Pièce aux murs en pierre, poutres apparentes et sol en terre cuite" },
  { id: "batiment-pierre", src: batimentPierre, category: "construction", alt: "Volume en pierres apparentes accolé à une maison en pierre" },
  { id: "sdb-verriere", src: sdbVerriere, category: "renovation", alt: "Douche à l'italienne avec verrière noire et sol en carrelage octogonal" },
  { id: "terrasse-bois", src: terrasseBois, category: "exterieur", alt: "Terrasse en bois autour d'une piscine, soutenue par un mur en pierre" },
  { id: "maisons", src: maisons, category: "construction", alt: "Maisons enduites aux tons sable avec allée en gravier" },
  { id: "couloir", src: couloir, category: "renovation", alt: "Couloir lumineux au sol en tomettes avec portes-fenêtres" },
  { id: "piscine-muret", src: piscineMuret, category: "exterieur", alt: "Bassin en cours de réalisation avec muret habillé de pierre" },
  { id: "sdb-carrelage", src: sdbCarrelage, category: "renovation", alt: "Salle de bain avec douche vitrée, carrelage noir et blanc et radiateur en fonte" },
  { id: "garage", src: garage, category: "construction", alt: "Garage maçonné et enduit avec porte sectionnelle blanche" },
  { id: "terrasse-couverte", src: terrasseCouverte, category: "exterieur", alt: "Terrasse couverte au dallage de pierre claire ouverte sur le jardin" },
  { id: "piece-baies", src: pieceBaies, category: "renovation", alt: "Pièce rénovée avec baies vitrées et sol imitation parquet" },
  { id: "fondations", src: fondations, category: "construction", alt: "Fondations et premiers rangs de blocs maçonnés sur un terrain" },
  { id: "piscine-palmiers", src: piscinePalmiers, category: "exterieur", alt: "Piscine avec plage en dallage et palmiers en arrière-plan" },
  { id: "carreaux-ciment", src: carreauxCiment, category: "renovation", alt: "Sol en carreaux de ciment à motifs posé lors d'une rénovation" },
  { id: "toiture", src: toiture, category: "renovation", alt: "Toiture en tuiles canal provençales" },
  { id: "interieur-poutres", src: interieurPoutres, category: "renovation", alt: "Grande pièce en cours de rénovation avec poutres et dallage" },
  { id: "batisse", src: batisse, category: "renovation", alt: "Bâtisse ancienne aux volets bleus pendant un chantier" },
];

export const byId = (id: string) => {
  const p = photos.find((x) => x.id === id);
  if (!p) throw new Error(`Photo inconnue: ${id}`);
  return p;
};

export const byCategory = (c: Category) => photos.filter((p) => p.category === c);
