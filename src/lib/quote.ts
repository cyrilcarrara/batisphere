/** Règles partagées entre le formulaire (client) et l'API (serveur). */
export const projectTypes = [
  { value: "construction", label: "Construction sur mesure" },
  { value: "renovation", label: "Rénovation de bâtiment ancien" },
  { value: "exterieur", label: "Aménagement extérieur / piscine" },
  { value: "autre", label: "Autre projet" },
] as const;

export type ProjectType = (typeof projectTypes)[number]["value"];

export const FILE_RULES = {
  maxFiles: 5,
  // Limite globale volontairement inférieure à la taille maximale des requêtes des hébergeurs serverless (~4,5 Mo).
  maxTotalBytes: 4 * 1024 * 1024,
  accept: ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif", "application/pdf"],
  extensions: [".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif", ".pdf"],
};

export const LIMITS = { name: 100, phone: 25, email: 160, city: 100, description: 4000 };

export const emailRe = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
export const phoneRe = /^(?:\+|00)?[\d\s.\-()]{9,20}$/;

export type FieldErrors = Partial<Record<"nom" | "telephone" | "email" | "commune" | "type" | "description" | "consentement" | "fichiers", string>>;

export function validateFields(v: {
  nom: string;
  telephone: string;
  email: string;
  commune: string;
  type: string;
  description: string;
  consentement: boolean;
}): FieldErrors {
  const e: FieldErrors = {};
  if (v.nom.trim().length < 2) e.nom = "Merci d'indiquer votre nom et prénom.";
  else if (v.nom.length > LIMITS.name) e.nom = "Ce champ est trop long.";
  const digits = v.telephone.replace(/\D/g, "");
  if (!phoneRe.test(v.telephone.trim()) || digits.length < 9 || digits.length > 15) e.telephone = "Merci d'indiquer un numéro de téléphone valide.";
  if (!emailRe.test(v.email.trim()) || v.email.length > LIMITS.email) e.email = "Merci d'indiquer une adresse email valide.";
  if (v.commune.trim().length < 2) e.commune = "Merci d'indiquer la commune du chantier.";
  else if (v.commune.length > LIMITS.city) e.commune = "Ce champ est trop long.";
  if (!projectTypes.some((p) => p.value === v.type)) e.type = "Merci de choisir un type de projet.";
  if (v.description.trim().length < 15) e.description = "Décrivez votre projet en quelques mots (15 caractères minimum).";
  else if (v.description.length > LIMITS.description) e.description = `Votre description est limitée à ${LIMITS.description} caractères.`;
  if (!v.consentement) e.consentement = "Votre accord est nécessaire pour traiter votre demande.";
  return e;
}
