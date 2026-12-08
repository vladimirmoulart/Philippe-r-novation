import Image from "next/image";
import { getServicesParUnivers } from "@/content/services";
import { etapesFacade, facteursDevisFacade, faqFacade, prestationsFacade, signesFacade } from "@/content/facade";
import { BlocAppel } from "@/components/blocs/bloc-appel";
import { HeroInterne } from "@/components/pages/hero-interne";
import { Section } from "@/components/ui/section";

export function PageFacade() {
  const services = getServicesParUnivers("facade");
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqFacade.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.reponse },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <HeroInterne
        cheminCourant="/services/facade"
        titre="Ravalement et nettoyage de façade à Rochegude"
        surtitre="Préparation, remise en état et protection des supports"
        description="Une façade ne se traite pas uniquement selon son apparence. La nature du support, l’adhérence des anciennes finitions, les fissures et les traces d’humidité orientent la préparation et le choix du revêtement."
        filAriane={[{ label: "Services", href: "/services" }, { label: "Façade" }]}
        aside={
          <div className="rounded-card border border-ink-inverse/15 bg-ink-inverse/10 p-6 backdrop-blur-md">
            <p className="mb-2 text-sm font-bold text-ink-inverse/65">Avant de choisir une finition</p>
            <p className="font-display text-xl font-extrabold">Examiner et préparer le support</p>
            <p className="mt-3 text-sm text-ink-inverse/75">Une finition durable dépend d’abord de la tenue et de la préparation de la façade existante.</p>
          </div>
        }
      />

      <nav aria-label="Accès rapide aux sections de la page Façade" className="sticky top-24 z-30 border-y border-border bg-surface/95 shadow-card backdrop-blur-md xl:top-32">
        <div className="mx-auto flex max-w-content justify-center px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-surface-dark p-1.5 shadow-raised">
            {[["Problèmes", "#problemes-facade"], ["Prestations", "#prestations-facade"], ["Déroulement", "#deroulement-facade"]].map(([label, href]) => (
              <a key={href} href={href} className="inline-flex min-h-10 shrink-0 items-center rounded-full px-4 py-2 text-sm font-bold text-ink-inverse transition-colors hover:bg-brand hover:text-on-brand focus-visible:bg-brand focus-visible:text-on-brand sm:px-6">{label}</a>
            ))}
          </div>
        </div>
      </nav>

      <Section>
        <div id="problemes-facade" className="mb-12 max-w-3xl scroll-mt-56">
          <p className="mb-3 text-sm font-extrabold text-brand">Observer avant de recouvrir</p>
          <h2 className="mb-4">Les signes d’une façade à contrôler</h2>
          <p className="text-lg text-ink-muted">Une nouvelle peinture ne corrige pas la cause d’une fissure, d’un décollement ou d’une humidité persistante. L’état du support guide les travaux à prévoir.</p>
        </div>
        <div className="grid gap-x-8 gap-y-3 md:grid-cols-2 lg:grid-cols-3">
          {signesFacade.map((signe, index) => (
            <article key={signe.titre} className="border-t border-border py-6">
              <p className="mb-3 text-sm font-extrabold text-brand">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mb-3 text-xl">{signe.titre}</h3>
              <p className="text-ink-muted">{signe.texte}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="bg-surface-muted">
        <div id="prestations-facade" className="mb-12 max-w-3xl scroll-mt-56">
          <p className="mb-3 text-sm font-extrabold text-brand">Prestations façade</p>
          <h2 className="mb-4">Nettoyer, préparer et remettre en état</h2>
          <p className="text-lg text-ink-muted">Les opérations sont choisies selon le matériau, l’ancienne finition et les défauts visibles. La préparation du support conditionne la suite du chantier.</p>
        </div>
        <div className="mb-8 grid gap-5 lg:grid-cols-2">
          {services.map((service, index) => (
            <article key={service.slug} className="grid overflow-hidden rounded-card border border-border bg-surface shadow-card sm:grid-cols-[minmax(12rem,0.8fr)_minmax(0,1.2fr)]">
              {service.image && <Image src={service.image.src} alt={service.image.alt} width={service.image.largeur} height={service.image.hauteur} sizes="(min-width: 1024px) 25vw, 100vw" className="h-full min-h-64 w-full object-cover" />}
              <div className="p-7">
                <p className="mb-5 text-sm font-extrabold text-brand">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mb-3">{service.titre}</h3>
                <p className="text-ink-muted">{service.resume}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {prestationsFacade.map((prestation) => (
            <article key={prestation.titre} className="rounded-card border border-border bg-surface p-6">
              <h3 className="mb-3 text-xl">{prestation.titre}</h3>
              <p className="text-sm leading-6 text-ink-muted">{prestation.texte}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="bg-surface-dark text-ink-inverse">
        <div id="deroulement-facade" className="mb-12 max-w-3xl scroll-mt-56">
          <p className="mb-3 text-sm font-extrabold text-accent">Le chantier étape par étape</p>
          <h2 className="mb-4 text-ink-inverse">La préparation avant la finition</h2>
          <p className="text-lg text-ink-inverse/70">Le déroulement varie selon l’état de la façade et l’ampleur des réparations nécessaires.</p>
        </div>
        <ol className="grid gap-px overflow-hidden rounded-card border border-ink-inverse/15 bg-ink-inverse/15 md:grid-cols-2 xl:grid-cols-4">
          {etapesFacade.map((etape, index) => (
            <li key={etape.titre} className="bg-surface-dark p-7">
              <p className="mb-6 font-display text-3xl font-extrabold text-accent">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mb-3 text-xl text-ink-inverse">{etape.titre}</h3>
              <p className="text-sm leading-6 text-ink-inverse/70">{etape.texte}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          <div>
            <p className="mb-3 text-sm font-extrabold text-brand">Préparation du support</p>
            <h2 className="mb-5">Une façade saine avant une nouvelle finition</h2>
            <div className="grid gap-4 text-lg text-ink-muted">
              <p>Recouvrir une surface mal adhérente reporte le problème. Les zones fragiles doivent être identifiées et préparées avant l’application d’un nouveau produit.</p>
              <p>La météo, l’exposition et le temps de séchage nécessaire sont également pris en compte lors de l’organisation du chantier.</p>
            </div>
          </div>
          <div className="rounded-card bg-brand-subtle p-7 sm:p-9">
            <p className="mb-3 text-sm font-extrabold text-brand">Préparer un devis</p>
            <h2 className="mb-5 text-[var(--font-size-h3)]">Ce qui influence les travaux</h2>
            <ul className="grid gap-3">
              {facteursDevisFacade.map((facteur) => <li key={facteur} className="flex gap-3 text-ink-muted"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" aria-hidden="true" /><span>{facteur}</span></li>)}
            </ul>
            <p className="mt-6 text-sm font-bold text-ink">Le prix et le déroulement sont précisés après examen de la façade et des conditions d’accès.</p>
          </div>
        </div>
      </Section>

      <Section className="bg-surface-muted">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <p className="mb-3 text-sm font-extrabold text-brand">Questions fréquentes</p>
            <h2 className="mb-4">Avant un nettoyage ou un ravalement</h2>
            <p className="text-ink-muted">Le choix de la méthode dépend de la nature et de l’état du support existant.</p>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {faqFacade.map((item) => (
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
