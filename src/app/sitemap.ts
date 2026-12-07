import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["/", 1, "monthly"],
    ["/prestations", 0.9, "monthly"],
    ...services.map((s) => [`/prestations/${s.slug}`, 0.9, "monthly"] as [string, number, "monthly"]),
    ["/realisations", 0.8, "monthly"],
    ["/a-propos", 0.6, "yearly"],
    ["/contact", 0.8, "yearly"],
    ["/mentions-legales", 0.2, "yearly"],
    ["/politique-de-confidentialite", 0.2, "yearly"],
  ];
  return pages.map(([path, priority, changeFrequency]) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
