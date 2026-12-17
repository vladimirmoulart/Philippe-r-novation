import type { Metadata } from "next";
import Link from "next/link";
import { BlocAppel } from "@/components/blocs/bloc-appel";
import { HeroInterne } from "@/components/pages/hero-interne";
import { Section } from "@/components/ui/section";
import { departementsVilles, getVillesParDepartement, villes } from "@/content/villes";
import { creerMetadata, URL_SITE } from "@/lib/seo";

export const metadata: Metadata = creerMetadata({
  titre: "Zones d’intervention en Drôme, Vaucluse et Gard",
  description: "Retrouvez les communes de Drôme, du Vaucluse et du Gard où Philippe Rénovation intervient pour la toiture, la zinguerie et la façade.",
  chemin: "/zones-intervention",
});

const collectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Zones d’intervention de Philippe Rénovation",
  url: `${URL_SITE}/zones-intervention`,
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: villes.length,
    itemListElement: villes.map((ville, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `Couvreur à ${ville.ville}`,
      url: `${URL_SITE}/${ville.slug}`,
    })),
  },
};

export default function ZonesIntervention() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd).replace(/</g, "\\u003c") }} />
      <HeroInterne
        cheminCourant="/zones-intervention"
        titre="Nos zones d’intervention"
        surtitre="Drôme, Vaucluse et Gard"
        description="Philippe Rénovation se déplace depuis Rochegude pour les travaux de toiture, de gouttière, de zinguerie et de façade dans les communes présentées ci-dessous."
        filAriane={[{ label: "Zones d’intervention" }]}
      />

      <Section>
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-extrabold text-brand">Un artisan basé à Rochegude</p>
          <h2 className="mb-4 tracking-[-0.025em]">Choisissez votre commune</h2>
          <p className="text-lg text-ink-muted">Chaque page rassemble les prestations proposées et les informations locales transmises pour la commune concernée.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {departementsVilles.map((departement) => {
            const communes = getVillesParDepartement(departement);
            return (
              <section key={departement} className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
                <div className="border-b border-border bg-surface-dark p-6 text-ink-inverse">
                  <p className="text-sm font-bold text-accent">{communes.length} communes</p>
                  <h2 className="mt-1 text-2xl text-ink-inverse">{departement}</h2>
                </div>
                <ul className="divide-y divide-border">
                  {communes.map((commune) => (
                    <li key={commune.slug}>
                      <Link href={`/${commune.slug}`} className="flex min-h-12 items-center justify-between gap-4 px-6 py-3 font-bold transition-colors hover:bg-brand-subtle hover:text-brand">
                        <span>{commune.ville}</span>
                        <span className="text-sm font-normal text-ink-muted">{commune.cp}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </Section>
      <BlocAppel />
    </>
  );
}
