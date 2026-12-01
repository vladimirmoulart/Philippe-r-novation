import type { Metadata } from "next";

export const URL_SITE = "https://philipperenovation.fr";
export const IMAGE_PARTAGE = "/images/accueil/couvreur-pose-tuiles-hero.webp";

export function creerMetadata({ titre, description, chemin }: { titre: string; description: string; chemin: string }): Metadata {
  return {
    title: titre,
    description,
    alternates: { canonical: chemin },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: "Philippe Rénovation",
      title: titre,
      description,
      url: chemin,
      images: [{ url: IMAGE_PARTAGE, width: 1500, height: 1000, alt: "Artisan couvreur posant des tuiles sur une toiture" }],
    },
  };
}
