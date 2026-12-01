import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { universServices } from "@/content/services";
import { PageFacade } from "@/components/pages/page-facade";
import { PageGouttiereZinguerie } from "@/components/pages/page-gouttiere-zinguerie";
import { PageToiture } from "@/components/pages/page-toiture";

export const dynamicParams = false;

export function generateStaticParams() {
  return universServices.map((univers) => ({ slug: univers.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const univers = universServices.find((item) => item.slug === slug);
  if (!univers) return {};
  if (univers.slug === "toiture") {
    return {
      title: "Travaux de toiture à Rochegude",
      description: "Pose, rénovation, entretien et réparation de toiture autour de Rochegude avec Philippe Rénovation. Charpente, tuiles, cheminée et fenêtre de toit.",
    };
  }
  if (univers.slug === "gouttiere-zinguerie") {
    return {
      title: "Gouttière et zinguerie à Rochegude",
      description: "Pose, réparation et nettoyage de gouttières, raccords et zinguerie de toiture autour de Rochegude avec Philippe Rénovation.",
    };
  }
  if (univers.slug === "facade") {
    return {
      title: "Ravalement et nettoyage de façade à Rochegude",
      description: "Nettoyage, préparation, ravalement et protection de façade autour de Rochegude avec Philippe Rénovation.",
    };
  }
  return {};
}

export default async function PageService({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const univers = universServices.find((item) => item.slug === slug);
  if (!univers) notFound();
  if (univers.slug === "toiture") return <PageToiture />;
  if (univers.slug === "gouttiere-zinguerie") return <PageGouttiereZinguerie />;
  if (univers.slug === "facade") return <PageFacade />;
  notFound();
}
