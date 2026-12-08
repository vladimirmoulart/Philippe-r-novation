import Image from "next/image";
import { entreprise } from "@/content/entreprise";
import { getServicesParUnivers } from "@/content/services";
import { etapesToiture, facteursDevisToiture, faqToiture, signesToiture } from "@/content/toiture";
import { BlocAppel } from "@/components/blocs/bloc-appel";
import { HeroInterne } from "@/components/pages/hero-interne";
import { Section } from "@/components/ui/section";

export function PageToiture() {
  const services = getServicesParUnivers("toiture");
  const assurance = entreprise.assuranceDecennale;
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqToiture.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.reponse },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <HeroInterne
        cheminCourant="/services/toiture"
        titre="Travaux de toiture à Rochegude et aux alentours"
        surtitre="Pose, rénovation, entretien et réparation"
        description="Une toiture doit être examinée dans son ensemble : tuiles, charpente, faîtage, rives, raccords et évacuation des eaux. Philippe Rénovation étudie le support avant de définir les travaux adaptés."
        filAriane={[{ label: "Services", href: "/services" }, { label: "Toiture" }]}
        aside={
          <div className="rounded-card border border-ink-inverse/15 bg-ink-inverse/10 p-6 backdrop-blur-md">
            <p className="mb-2 text-sm font-bold text-ink-inverse/65">Assurance décennale</p>
            <p className="font-display text-xl font-extrabold">{assurance.assureur}</p>
            <p className="mt-3 text-sm text-ink-inverse/75">Activités mentionnées : {assurance.activitesCouvertes.join(" et ").toLocaleLowerCase("fr-FR")}.</p>
          </div>
        }
      />

      <nav aria-label="Accès rapide aux sections de la page Toiture" className="sticky top-24 z-30 border-y border-border bg-surface/95 shadow-card backdrop-blur-md xl:top-32">
        <div className="mx-auto flex max-w-content justify-center px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-surface-dark p-1.5 shadow-raised">
            {[
              ["Problèmes", "#problemes-toiture"],
              ["Prestations", "#prestations-toiture"],
              ["Déroulement", "#deroulement-toiture"],
            ].map(([label, href]) => (
              <a key={href} href={href} className="inline-flex min-h-10 shrink-0 items-center rounded-full px-4 py-2 text-sm font-bold text-ink-inverse transition-colors hover:bg-brand hover:text-on-brand focus-visible:bg-brand focus-visible:text-on-brand sm:px-6">{label}</a>
            ))}
          </div>
        </div>
      </nav>

      <Section>
        <div id="problemes-toiture" className="mb-12 max-w-3xl scroll-mt-56">
          <p className="mb-3 text-sm font-extrabold text-brand">Observer avant d’intervenir</p>
          <h2 className="mb-4">Les signes à ne pas laisser sans vérification</h2>
          <p className="text-lg text-ink-muted">Un défaut visible à l’intérieur peut provenir d’un point situé plus haut sur la couverture. Le diagnostic sert à distinguer un problème localisé d’une dégradation plus étendue.</p>
        </div>
        <div className="grid gap-x-8 gap-y-3 md:grid-cols-2 lg:grid-cols-3">
          {signesToiture.map((signe, index) => (
            <article key={signe.titre} className="border-t border-border py-6">
              <p className="mb-3 text-sm font-extrabold text-brand">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mb-3 text-xl">{signe.titre}</h3>
              <p className="text-ink-muted">{signe.texte}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="bg-surface-muted">
        <div id="prestations-toiture" className="mb-12 max-w-3xl scroll-mt-56">
          <p className="mb-3 text-sm font-extrabold text-brand">Prestations toiture</p>
          <h2 className="mb-4">Une intervention adaptée à l’état de la couverture</h2>
          <p className="text-lg text-ink-muted">Chaque prestation répond à une situation différente. Les travaux utiles sont déterminés après examen des supports et des points sensibles.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article key={service.slug} className="group overflow-hidden rounded-card border border-border bg-surface shadow-card">
              {service.image ? (
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
                  <Image src={service.image.src} alt={service.image.alt} width={service.image.largeur} height={service.image.hauteur} sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-surface text-sm font-extrabold text-brand shadow-card">{String(index + 1).padStart(2, "0")}</span>
                </div>
              ) : (
                <div className="grid aspect-[4/3] place-items-center bg-brand-subtle">
                  <span className="font-display text-5xl font-extrabold text-brand/30">{String(index + 1).padStart(2, "0")}</span>
                </div>
              )}
              <div className="p-6">
                <h3 className="mb-3">{service.titre}</h3>
                <p className="text-ink-muted">{service.resume}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section className="bg-surface-dark text-ink-inverse">
        <div id="deroulement-toiture" className="mb-12 max-w-3xl scroll-mt-56">
          <p className="mb-3 text-sm font-extrabold text-accent">Le chantier étape par étape</p>
          <h2 className="mb-4 text-ink-inverse">Des travaux définis à partir du bâtiment existant</h2>
          <p className="text-lg text-ink-inverse/70">Le déroulement exact varie selon qu’il s’agit d’une réparation, d’un entretien ou d’une rénovation complète.</p>
        </div>
        <ol className="grid gap-px overflow-hidden rounded-card border border-ink-inverse/15 bg-ink-inverse/15 md:grid-cols-2 xl:grid-cols-4">
          {etapesToiture.map((etape, index) => (
            <li key={etape.titre} className="bg-surface-dark p-7">
              <p className="mb-6 font-display text-3xl font-extrabold text-accent">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mb-3 text-xl text-ink-inverse">{etape.titre}</h3>
              <p className="text-sm leading-6 text-ink-inverse/70">{etape.texte}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div id="devis-toiture" className="grid scroll-mt-40 gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="rounded-card border border-border bg-surface p-7 shadow-card sm:p-9">
            <p className="mb-3 text-sm font-extrabold text-brand">Réparer ou entretenir</p>
            <h2 className="mb-5 text-[var(--font-size-h3)]">Le bon traitement dépend du support</h2>
            <div className="grid gap-4 text-ink-muted">
              <p>Un nettoyage retire les dépôts présents, mais la méthode doit respecter la résistance et la porosité des tuiles.</p>
              <p>Un hydrofuge peut être envisagé sur un support compatible. Il ne corrige jamais une tuile cassée, un raccord défaillant ou un défaut d’étanchéité.</p>
              <p>Lorsque plusieurs zones sont dégradées, une rénovation plus large peut être préférable à l’accumulation de réparations ponctuelles.</p>
            </div>
          </div>
          <div className="rounded-card bg-brand-subtle p-7 sm:p-9">
            <p className="mb-3 text-sm font-extrabold text-brand">Préparer un devis</p>
            <h2 className="mb-5 text-[var(--font-size-h3)]">Ce qui influence les travaux</h2>
            <ul className="grid gap-3">
              {facteursDevisToiture.map((facteur) => <li key={facteur} className="flex gap-3 text-ink-muted"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" /><span>{facteur}</span></li>)}
            </ul>
            <p className="mt-6 text-sm font-bold text-ink">Les prix et délais sont précisés après vérification des éléments utiles au projet.</p>
          </div>
        </div>
      </Section>

      <Section className="bg-surface-muted">
        <div id="assurance-toiture" className="grid scroll-mt-40 gap-8 rounded-card border border-border bg-surface p-7 shadow-card lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:p-10">
          <div>
            <p className="mb-3 text-sm font-extrabold text-brand">Réassurance</p>
            <h2 className="mb-4 text-[var(--font-size-h3)]">Assurance responsabilité civile décennale</h2>
            <p className="text-ink-muted">Les informations ci-contre reprennent l’attestation transmise pour la période indiquée.</p>
          </div>
          <dl className="grid gap-5 sm:grid-cols-2">
            <div><dt className="text-sm font-bold text-ink-muted">Assureur</dt><dd className="mt-1 font-bold">{assurance.assureur}</dd></div>
            <div><dt className="text-sm font-bold text-ink-muted">Contrat</dt><dd className="mt-1 font-bold">{assurance.contrat}</dd></div>
            <div><dt className="text-sm font-bold text-ink-muted">Activités mentionnées</dt><dd className="mt-1 font-bold">{assurance.activitesCouvertes.join(" · ")}</dd></div>
            <div><dt className="text-sm font-bold text-ink-muted">Zone</dt><dd className="mt-1 font-bold">{assurance.zone}</dd></div>
            <div className="sm:col-span-2"><dt className="text-sm font-bold text-ink-muted">Période de validité de l’attestation</dt><dd className="mt-1 font-bold">Du 18 décembre 2025 au 17 décembre 2026</dd></div>
          </dl>
        </div>
      </Section>

      <Section>
        <div id="faq-toiture" className="grid scroll-mt-40 gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <p className="mb-3 text-sm font-extrabold text-brand">Questions fréquentes</p>
            <h2 className="mb-4">Avant vos travaux de toiture</h2>
            <p className="text-ink-muted">Ces réponses donnent des repères généraux. L’état réel de la toiture reste déterminant.</p>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {faqToiture.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-display text-lg font-extrabold text-ink marker:hidden"><span>{item.question}</span><span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-subtle text-brand transition-transform group-open:rotate-45">+</span></summary>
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
