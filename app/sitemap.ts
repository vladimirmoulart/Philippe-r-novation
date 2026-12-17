import type { MetadataRoute } from "next";
import { universServices } from "@/content/services";
import { villes } from "@/content/villes";
import { URL_SITE } from "@/lib/seo";

const derniereModification = new Date("2026-12-17T00:00:00+01:00");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Array<{ chemin: string; frequence: "weekly" | "monthly" | "yearly"; priorite: number }> = [
    { chemin: "", frequence: "weekly", priorite: 1 },
    { chemin: "/services", frequence: "monthly", priorite: 0.9 },
    { chemin: "/zones-intervention", frequence: "monthly", priorite: 0.8 },
    { chemin: "/urgence-fuite-toiture", frequence: "monthly", priorite: 0.9 },
    { chemin: "/realisations", frequence: "monthly", priorite: 0.8 },
    { chemin: "/avis", frequence: "monthly", priorite: 0.7 },
    { chemin: "/a-propos", frequence: "yearly", priorite: 0.6 },
    { chemin: "/contact", frequence: "yearly", priorite: 0.7 },
    { chemin: "/demande-de-devis", frequence: "yearly", priorite: 0.7 },
    { chemin: "/etre-rappele", frequence: "yearly", priorite: 0.5 },
    { chemin: "/mentions-legales", frequence: "yearly", priorite: 0.2 },
    { chemin: "/politique-de-confidentialite", frequence: "yearly", priorite: 0.2 },
  ];

  const pagesServices = universServices.map((univers) => ({
    chemin: `/services/${univers.slug}`,
    frequence: "monthly" as const,
    priorite: 0.9,
  }));

  const pagesVilles = villes.map((ville) => ({
    chemin: `/${ville.slug}`,
    frequence: "monthly" as const,
    priorite: 0.7,
  }));

  return [...pages, ...pagesServices, ...pagesVilles].map(({ chemin, frequence, priorite }) => ({
    url: `${URL_SITE}${chemin}`,
    lastModified: derniereModification,
    changeFrequency: frequence,
    priority: priorite,
  }));
}
