import type { Metadata } from "next";
import { FormulaireRappelCourt } from "@/components/formulaires/formulaire-rappel-court";
import { FilAriane } from "@/components/navigation/fil-ariane";
import { Section } from "@/components/ui/section";
import { creerMetadata } from "@/lib/seo";

export const metadata: Metadata = creerMetadata({ titre: "Être rappelé", description: "Indiquez le créneau auquel vous souhaitez être rappelé par Philippe Rénovation.", chemin: "/etre-rappele" });

export default function EtreRappele() {
  return <Section as="div"><FilAriane elements={[{ label: "Être rappelé" }]} cheminCourant="/etre-rappele" /><div className="mt-10 max-w-xl"><h1 className="mb-5">Être rappelé</h1><p className="mb-8 text-lg text-ink-muted">Indiquez vos coordonnées et le moment de la journée qui vous convient le mieux.</p><FormulaireRappelCourt /></div></Section>;
}
