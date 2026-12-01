import type { Metadata } from "next";
import { FormulaireDevis } from "@/components/formulaires/formulaire-devis";
import { FilAriane } from "@/components/navigation/fil-ariane";
import { Section } from "@/components/ui/section";
import { creerMetadata } from "@/lib/seo";

export const metadata: Metadata = creerMetadata({ titre: "Demande de devis", description: "Décrivez votre projet de toiture, zinguerie ou façade à Philippe Rénovation.", chemin: "/demande-de-devis" });

export default function DemandeDeDevis() {
  return <Section as="div"><FilAriane elements={[{ label: "Demande de devis" }]} cheminCourant="/demande-de-devis" /><div className="mt-10 max-w-3xl"><h1 className="mb-5">Demande de devis</h1><p className="mb-8 text-lg text-ink-muted">Décrivez le bâtiment, le problème constaté et les travaux envisagés. Vous pouvez joindre des photographies pour faciliter le premier examen de votre demande.</p><FormulaireDevis /></div></Section>;
}
