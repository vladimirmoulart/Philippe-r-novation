import type { Metadata } from "next";
import Link from "next/link";
import { entreprise } from "@/content/entreprise";
import { universServices } from "@/content/services";
import { BlocAppel } from "@/components/blocs/bloc-appel";
import { HeroInterne } from "@/components/pages/hero-interne";
import { BoutonLien } from "@/components/ui/bouton";
import { Carte } from "@/components/ui/carte";
import { Section } from "@/components/ui/section";
import { creerMetadata } from "@/lib/seo";

export const metadata: Metadata = creerMetadata({ titre: "À propos de Philippe Rénovation à Rochegude", description: "Découvrez l’activité de Philippe Rénovation à Rochegude pour les travaux de toiture, zinguerie et façade.", chemin: "/a-propos" });

export default function APropos() {
  return <>
    <HeroInterne cheminCourant="/a-propos" titre="Philippe Rénovation, artisan à Rochegude" surtitre="À propos" description="Un interlocuteur local pour examiner votre besoin et vous orienter vers les travaux adaptés à votre toiture, votre zinguerie ou votre façade." filAriane={[{ label: "À propos" }]} aside={<BoutonLien href="/contact" className="justify-self-start lg:justify-self-end">Présenter votre projet</BoutonLien>} />

    <Section>
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="rounded-card bg-brand-subtle p-7 sm:p-9">
          <p className="font-display text-2xl font-extrabold text-brand">{entreprise.nom}</p>
          <p className="mt-4 text-lg text-ink-muted">{entreprise.adresse.voie}<br />{entreprise.adresse.codePostal} {entreprise.adresse.ville}</p>
        </div>
        <div>
          <p className="mb-3 text-sm font-extrabold text-brand">Une demande examinée dans son contexte</p>
          <h2 className="mb-6">Comprendre le bâtiment avant de parler de travaux</h2>
          <div className="grid gap-5 text-lg text-ink-muted">
            <p>Une fuite, une tuile déplacée ou une façade dégradée ne se traite pas avec une réponse standard. La nature du support, son état et l’origine du désordre doivent guider l’intervention.</p>
            <p>Le premier échange sert à préciser votre situation. Lorsque l’examen sur place est nécessaire, il permet de définir les travaux à envisager et les points à faire apparaître dans le devis.</p>
            <p>Les prix, délais et garanties ne sont annoncés qu’après confirmation des éléments utiles au projet.</p>
          </div>
        </div>
      </div>
    </Section>

    <Section className="bg-surface-muted">
      <div className="max-w-3xl"><p className="mb-3 text-sm font-extrabold text-brand">Les domaines d’intervention</p><h2 className="mb-5">Un même contact pour l’enveloppe du bâtiment</h2><p className="text-lg text-ink-muted">Les services sont organisés en trois thèmes pour identifier rapidement le bon point d’entrée.</p></div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {universServices.map((univers) => <Carte key={univers.slug}><h3 className="mb-3">{univers.titre}</h3><p className="mb-5 text-ink-muted">{univers.resume}</p><Link href={`/services/${univers.slug}`} className="font-bold text-brand underline-offset-4 hover:underline">Voir les services<span className="sr-only"> de {univers.titre}</span></Link></Carte>)}
      </div>
    </Section>

    <Section>
      <div className="overflow-hidden rounded-card border border-border bg-surface-muted p-6 shadow-card sm:p-8 lg:p-10">
        <div className="mb-8 max-w-2xl">
          <p className="mb-2 text-sm font-extrabold text-brand">Une méthode simple</p>
          <h2 className="text-[var(--font-size-h3)]">De votre demande au devis</h2>
        </div>
        <ol className="relative grid gap-4 md:grid-cols-3 md:gap-0 md:before:absolute md:before:left-[16.66%] md:before:right-[16.66%] md:before:top-5 md:before:h-px md:before:bg-border md:before:content-['']">
          {[
            { titre: "Écouter la demande", texte: "Vous expliquez le problème constaté, le bâtiment concerné et le résultat recherché." },
            { titre: "Examiner les supports", texte: "L’état de la toiture ou de la façade permet d’écarter les réponses inadaptées." },
            { titre: "Définir l’intervention", texte: "Le devis décrit les travaux retenus après les vérifications nécessaires." },
          ].map((etape, index) => (
            <li key={etape.titre} className="relative grid grid-cols-[2.75rem_1fr] gap-4 rounded-card bg-surface p-5 md:block md:rounded-none md:bg-transparent md:px-6 md:py-0 md:text-center">
              <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full bg-brand font-display text-xs font-extrabold text-ink-inverse shadow-card md:mx-auto md:mb-5">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="mb-2 text-lg">{etape.titre}</h3>
                <p className="text-sm leading-6 text-ink-muted">{etape.texte}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
    <BlocAppel />
  </>;
}
