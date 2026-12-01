import type { Metadata } from "next";
import { entreprise } from "@/content/entreprise";
import { etapesUrgence, faqUrgence, gestesUrgence, situationsUrgence } from "@/content/urgence";
import { BlocAppel } from "@/components/blocs/bloc-appel";
import { LienTelephone } from "@/components/liens/lien-telephone";
import { HeroInterne } from "@/components/pages/hero-interne";
import { Section } from "@/components/ui/section";
import { creerMetadata } from "@/lib/seo";

export const metadata: Metadata = creerMetadata({ titre: "Urgence fuite de toiture 7 j/7 à Rochegude", description: "Fuite, tuile déplacée ou infiltration autour de Rochegude ? Appelez Philippe Rénovation au 06 30 26 73 61, urgences 7 j/7.", chemin: "/urgence-fuite-toiture" });

export default function UrgenceFuite() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqUrgence.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.reponse,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <HeroInterne
        cheminCourant="/urgence-fuite-toiture"
        titre="Urgence fuite de toiture 7 j/7"
        surtitre="Fuite, infiltration ou couverture endommagée"
        description={
          <>
            <p className="mb-6">Une entrée d’eau peut se déplacer sous la couverture avant d’apparaître à l’intérieur. Décrivez la situation par téléphone pour organiser les vérifications nécessaires.</p>
            <LienTelephone e164={entreprise.telephones.urgence.e164} contexte="urgence_hero" className="inline-flex min-h-12 items-center rounded-button bg-brand px-6 py-3 font-bold text-ink-inverse shadow-raised hover:bg-brand-hover">Appeler le {entreprise.telephones.urgence.display}</LienTelephone>
          </>
        }
        filAriane={[{ label: "Urgence fuite de toiture" }]}
        aside={
          <div className="rounded-card border border-ink-inverse/15 bg-ink-inverse/10 p-6 backdrop-blur-md">
            <p className="mb-2 text-sm font-bold text-ink-inverse/65">Horaires d’urgence</p>
            <p className="font-display text-2xl font-extrabold">7 jours sur 7</p>
            <p className="mt-3 text-sm text-ink-inverse/75">Le dimanche est réservé aux urgences. Les conditions d’intervention sont précisées pendant l’appel.</p>
          </div>
        }
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <p className="mb-3 text-sm font-extrabold text-brand">Avant toute intervention</p>
            <h2 className="mb-5">Protégez les lieux sans vous mettre en danger</h2>
            <p className="text-lg text-ink-muted">Une fuite demande d’agir avec méthode. La priorité reste la sécurité des occupants.</p>
          </div>
          <ol className="grid gap-4">
            {gestesUrgence.map((geste, index) => (
              <li key={geste} className="grid grid-cols-[2.75rem_1fr] items-start gap-4 border-b border-border pb-4 last:border-0">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-subtle text-sm font-extrabold text-brand">{String(index + 1).padStart(2, "0")}</span>
                <p className="pt-2 text-ink-muted">{geste}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section className="bg-surface-muted">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-extrabold text-brand">Quand appeler ?</p>
          <h2 className="mb-4">Les signes qui demandent une vérification</h2>
          <p className="text-lg text-ink-muted">Même une trace limitée peut révéler un défaut situé plus haut sur la toiture. Plus la situation est décrite précisément, plus le premier échange est utile.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {situationsUrgence.map((situation, index) => (
            <article key={situation.titre} className="rounded-card border border-border bg-surface p-7 shadow-card">
              <p className="mb-5 text-sm font-extrabold text-brand">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mb-3">{situation.titre}</h3>
              <p className="text-ink-muted">{situation.texte}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="bg-surface-dark text-ink-inverse">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-extrabold text-accent">Déroulement</p>
          <h2 className="mb-4 text-ink-inverse">De l’appel à la solution adaptée</h2>
          <p className="text-lg text-ink-inverse/70">La solution dépend de l’origine réelle de l’infiltration, de l’état du support et des conditions d’accès.</p>
        </div>
        <ol className="grid gap-px overflow-hidden rounded-card border border-ink-inverse/15 bg-ink-inverse/15 md:grid-cols-2 xl:grid-cols-4">
          {etapesUrgence.map((etape, index) => (
            <li key={etape.titre} className="bg-surface-dark p-7">
              <p className="mb-6 font-display text-3xl font-extrabold text-accent">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mb-3 text-xl text-ink-inverse">{etape.titre}</h3>
              <p className="text-sm leading-6 text-ink-inverse/70">{etape.texte}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <p className="mb-3 text-sm font-extrabold text-brand">Questions fréquentes</p>
            <h2 className="mb-4">Ce qu’il faut savoir en cas de fuite</h2>
            <p className="text-ink-muted">Si la situation évolue rapidement ou présente un danger, appelez directement plutôt que d’attendre une réponse par formulaire.</p>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {faqUrgence.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-display text-lg font-extrabold text-ink marker:hidden">
                  <span>{item.question}</span>
                  <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-subtle text-brand transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 max-w-3xl text-ink-muted">{item.reponse}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <BlocAppel />
    </>
  );
}
