import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlocAppel } from "@/components/blocs/bloc-appel";
import { LienTelephone } from "@/components/liens/lien-telephone";
import { HeroInterne } from "@/components/pages/hero-interne";
import { Section } from "@/components/ui/section";
import { BoutonLien } from "@/components/ui/bouton";
import { entreprise } from "@/content/entreprise";
import { universServices } from "@/content/services";
import { getVilleParSlug, getVillesProches, villes } from "@/content/villes";
import { creerMetadata, URL_SITE } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return villes.map((ville) => ({ slug: ville.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ville = getVilleParSlug(slug);
  if (!ville) return {};

  return creerMetadata({
    titre: `Couvreur à ${ville.ville} – Toiture et fuite`,
    description: `Couvreur à ${ville.ville} (${ville.cp}) : toiture, zinguerie, gouttière, façade et urgence fuite avec Philippe Rénovation, artisan basé à Rochegude.`,
    chemin: `/${ville.slug}`,
  });
}

export default async function PageVille({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ville = getVilleParSlug(slug);
  if (!ville) notFound();

  const chemin = `/${ville.slug}`;
  const villesProches = getVillesProches(ville);
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${URL_SITE}${chemin}#service`,
    name: `Couvreur à ${ville.ville}`,
    serviceType: "Travaux de couverture, zinguerie et façade",
    url: `${URL_SITE}${chemin}`,
    provider: { "@id": `${URL_SITE}/#entreprise` },
    areaServed: {
      "@type": "City",
      name: ville.ville,
      containedInPlace: { "@type": "AdministrativeArea", name: ville.departement },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c") }} />
      <HeroInterne
        cheminCourant={chemin}
        titre={`Couvreur à ${ville.ville}`}
        surtitre={`${ville.departement} · ${ville.cp}`}
        description={ville.accroche}
        filAriane={[
          { label: "Zones d’intervention", href: "/zones-intervention" },
          { label: ville.ville },
        ]}
        aside={<BoutonLien href="/demande-de-devis" className="justify-self-start lg:justify-self-end">Demander un devis</BoutonLien>}
      />

      <section className="border-b border-border bg-surface px-4 sm:px-6 lg:px-8" aria-label={`Repères pour ${ville.ville}`}>
        <div className="mx-auto grid max-w-content divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="px-6 py-7 text-center">
            <p className="text-sm font-bold text-ink-muted">Commune</p>
            <p className="mt-1 font-display text-xl font-extrabold">{ville.ville}</p>
          </div>
          <div className="px-6 py-7 text-center">
            <p className="text-sm font-bold text-ink-muted">Trajet indicatif depuis Rochegude</p>
            <p className="mt-1 font-display text-xl font-extrabold text-brand">{ville.trajet}</p>
          </div>
          <div className="px-6 py-7 text-center">
            <p className="text-sm font-bold text-ink-muted">Contact direct</p>
            <LienTelephone e164={entreprise.telephones.urgence.e164} contexte={`ville_${ville.slug}`} className="mt-1 block font-display text-xl font-extrabold underline decoration-brand decoration-2 underline-offset-4">{entreprise.telephones.urgence.display}</LienTelephone>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(19rem,0.65fr)] lg:items-start">
          <div>
            <p className="mb-3 text-sm font-extrabold text-brand">Une intervention adaptée au bâtiment</p>
            <h2 className="mb-6 tracking-[-0.025em]">Travaux de toiture à {ville.ville}</h2>
            <div className="grid gap-4 text-lg text-ink-muted">
              <p>Pour un entretien, une réparation ou une rénovation, la première étape consiste à examiner le support et à identifier l’origine du problème avant de définir les travaux.</p>
              <p>À {ville.ville}, les demandes peuvent notamment concerner {ville.specificite_locale}. La solution retenue dépend toujours de l’état réel de la couverture, des raccords et des évacuations d’eau.</p>
              <p>Philippe Rénovation est installé à Rochegude et reste votre interlocuteur du premier échange jusqu’à la préparation de l’intervention.</p>
            </div>
          </div>
          <aside className="rounded-card border border-brand/25 bg-brand-subtle p-7 shadow-card">
            <p className="mb-2 text-sm font-extrabold text-brand">Besoin d’un diagnostic ?</p>
            <h2 className="mb-4 text-2xl">Présentez votre besoin</h2>
            <p className="mb-6 text-ink-muted">Indiquez la commune, le problème observé et, si possible, les zones concernées. Ces éléments permettent de préparer le premier échange.</p>
            <BoutonLien href="/contact">Contacter l’entreprise</BoutonLien>
          </aside>
        </div>
      </Section>

      <Section className="bg-surface-muted">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-extrabold text-brand">Toiture, zinguerie et façade</p>
          <h2 className="mb-4 tracking-[-0.025em]">Les prestations proposées à {ville.ville}</h2>
          <p className="text-lg text-ink-muted">Les travaux sont regroupés par partie du bâtiment pour vous aider à accéder directement aux informations utiles.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {universServices.map((univers, index) => (
            <article key={univers.slug} className="flex flex-col rounded-card border border-border bg-surface p-7 shadow-card">
              <p className="mb-5 text-sm font-extrabold text-brand">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mb-3 text-2xl">{univers.titre}</h3>
              <p className="mb-7 flex-1 text-ink-muted">{univers.resume}</p>
              <Link href={`/services/${univers.slug}`} className="font-bold text-brand underline-offset-4 hover:underline">Découvrir {univers.titre.toLocaleLowerCase("fr-FR")}</Link>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-4xl">
          <p className="mb-3 text-center text-sm font-extrabold text-brand">Du constat à l’intervention</p>
          <h2 className="mb-10 text-center tracking-[-0.025em]">Comment préparer votre projet à {ville.ville} ?</h2>
          <ol className="grid gap-5 md:grid-cols-3">
            <li className="rounded-card border border-border p-6">
              <p className="mb-3 text-sm font-extrabold text-brand">01</p>
              <h3 className="mb-3 text-xl">Décrire le besoin</h3>
              <p className="text-ink-muted">Précisez les signes observés, leur emplacement et le moment où le problème est apparu.</p>
            </li>
            <li className="rounded-card border border-border p-6">
              <p className="mb-3 text-sm font-extrabold text-brand">02</p>
              <h3 className="mb-3 text-xl">Examiner les supports</h3>
              <p className="text-ink-muted">La couverture et ses points sensibles sont examinés pour distinguer une réparation ciblée d’une rénovation plus large.</p>
            </li>
            <li className="rounded-card border border-border p-6">
              <p className="mb-3 text-sm font-extrabold text-brand">03</p>
              <h3 className="mb-3 text-xl">Définir les travaux</h3>
              <p className="text-ink-muted">Le devis décrit les opérations retenues en fonction des vérifications réalisées et du résultat recherché.</p>
            </li>
          </ol>
        </div>
      </Section>

      <Section className="bg-surface-dark text-ink-inverse">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div>
            <p className="mb-3 text-sm font-extrabold text-accent">Autour de {ville.ville}</p>
            <h2 className="mb-4 text-ink-inverse">Interventions dans les communes voisines</h2>
            <p className="max-w-2xl text-ink-inverse/75">Retrouvez également les informations locales des autres communes desservies dans le {ville.departement}.</p>
          </div>
          <ul className="flex max-w-xl flex-wrap gap-3">
            {villesProches.map((commune) => (
              <li key={commune.slug}>
                <Link href={`/${commune.slug}`} className="inline-flex min-h-11 items-center rounded-button border border-ink-inverse/25 px-4 py-2 font-bold text-ink-inverse transition-colors hover:bg-ink-inverse/10">{commune.ville}</Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <BlocAppel />
    </>
  );
}
