import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { universServices, getServicesParUnivers } from "@/content/services";
import { BlocAppel } from "@/components/blocs/bloc-appel";
import { HeroInterne } from "@/components/pages/hero-interne";
import { Section } from "@/components/ui/section";
import { creerMetadata } from "@/lib/seo";

export const metadata: Metadata = creerMetadata({ titre: "Services de toiture, zinguerie et façade", description: "Découvrez les services de toiture, gouttière, zinguerie et façade proposés par Philippe Rénovation autour de Rochegude.", chemin: "/services" });

const reperes = [
  { titre: "Toiture", texte: "Couverture, charpente, fenêtre de toit, cheminée, entretien et réparation." },
  { titre: "Gouttière et zinguerie", texte: "Évacuation des eaux pluviales et raccords métalliques de toiture." },
  { titre: "Façade", texte: "Ravalement, nettoyage et protection des murs extérieurs." },
] as const;

export default function Services() {
  return (
    <>
      <HeroInterne
        cheminCourant="/services"
        titre="Nos services pour protéger et entretenir votre bâtiment"
        surtitre="Toiture, zinguerie et façade"
        description="Philippe Rénovation intervient sur les éléments exposés aux intempéries. Chaque demande commence par l’examen du support afin d’orienter les travaux vers la solution adaptée."
        filAriane={[{ label: "Services" }]}
        aside={
          <div className="rounded-card border border-ink-inverse/15 bg-ink-inverse/10 p-6 backdrop-blur-md">
            <p className="mb-2 text-sm font-bold text-ink-inverse/65">Une fuite en cours ?</p>
            <p className="mb-5 font-display text-xl font-extrabold">Accédez directement aux informations d’urgence.</p>
            <Link href="/urgence-fuite-toiture" className="inline-flex min-h-11 items-center rounded-button bg-brand px-5 py-2.5 font-bold text-ink-inverse hover:bg-brand-hover">Urgence fuite 7 j/7</Link>
          </div>
        }
      />

      <nav aria-label="Accès rapide aux univers de services" className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-content gap-px bg-border sm:grid-cols-3">
          {universServices.map((univers, index) => (
            <a key={univers.slug} href={`#${univers.slug}`} className="group flex min-h-24 items-center gap-4 bg-surface px-6 py-5 transition-colors hover:bg-brand-subtle focus-visible:bg-brand-subtle lg:px-8">
              <span className="font-display text-sm font-extrabold text-brand">{String(index + 1).padStart(2, "0")}</span>
              <span className="font-display text-lg font-extrabold text-ink group-hover:text-brand">{univers.titre}</span>
            </a>
          ))}
        </div>
      </nav>

      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-extrabold text-brand">Choisir le bon univers</p>
          <h2 className="mb-5 tracking-[-0.025em]">Une vue claire des prestations proposées</h2>
          <p className="text-lg text-ink-muted">Les prestations sont regroupées par partie du bâtiment. Les pages détaillées expliquent les problèmes observés, le déroulement d’une intervention et les points à examiner avant un devis.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reperes.map((repere, index) => (
            <article key={repere.titre} className="border-t-2 border-brand pt-6">
              <p className="mb-4 text-sm font-extrabold text-brand">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mb-3 text-xl">{repere.titre}</h3>
              <p className="text-sm leading-6 text-ink-muted">{repere.texte}</p>
            </article>
          ))}
        </div>
      </Section>

      <div className="bg-surface-muted">
        {universServices.map((univers, universIndex) => {
          const prestations = getServicesParUnivers(univers.slug);
          const image = prestations.find((service) => service.image)?.image;
          const imageAGauche = universIndex % 2 === 0;

          return (
            <Section key={univers.slug} className="border-t border-border first:border-t-0">
              <article id={univers.slug} className="scroll-mt-44 overflow-hidden rounded-card border border-border bg-surface shadow-card lg:grid lg:grid-cols-2">
                <div className={`relative min-h-72 overflow-hidden bg-surface-dark sm:min-h-96 lg:min-h-full ${imageAGauche ? "lg:order-1" : "lg:order-2"}`}>
                  {image ? <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 hover:scale-[1.03]" /> : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/65 via-transparent to-transparent" aria-hidden="true" />
                  <span className="absolute left-6 top-6 grid h-12 w-12 place-items-center rounded-full border border-ink-inverse/20 bg-surface-dark/45 font-display text-sm font-extrabold text-ink-inverse backdrop-blur-md">{String(universIndex + 1).padStart(2, "0")}</span>
                  <p className="absolute bottom-6 left-6 right-6 text-sm font-bold text-ink-inverse">{prestations.length} prestations regroupées dans cet univers</p>
                </div>

                <div className={`p-7 sm:p-10 lg:p-12 ${imageAGauche ? "lg:order-2" : "lg:order-1"}`}>
                  <p className="mb-3 text-sm font-extrabold text-brand">Univers {String(universIndex + 1).padStart(2, "0")}</p>
                  <h2 className="mb-4">{univers.titre}</h2>
                  <p className="mb-8 text-lg text-ink-muted">{univers.resume}</p>

                  <ul className="mb-9 divide-y divide-border border-y border-border">
                    {prestations.map((prestation, index) => (
                      <li key={prestation.slug} className="grid grid-cols-[2rem_1fr] gap-3 py-4">
                        <span className="pt-0.5 text-xs font-extrabold text-brand">{String(index + 1).padStart(2, "0")}</span>
                        <div>
                          <h3 className="mb-1 text-lg">{prestation.titre}</h3>
                          <p className="text-sm leading-6 text-ink-muted">{prestation.resume}</p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <Link href={`/services/${univers.slug}`} className="inline-flex min-h-11 items-center rounded-button bg-brand px-5 py-2.5 font-bold text-ink-inverse hover:bg-brand-hover">Découvrir les services {univers.titre.toLocaleLowerCase("fr-FR")}</Link>
                </div>
              </article>
            </Section>
          );
        })}
      </div>

      <Section className="bg-surface-dark text-ink-inverse">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-extrabold text-accent">Vous ne savez pas quelle prestation choisir ?</p>
            <h2 className="mb-4 text-ink-inverse">Décrivez simplement le problème observé</h2>
            <p className="text-lg text-ink-inverse/70">Une trace d’humidité, des tuiles déplacées, une gouttière qui déborde ou une façade marquée suffisent pour commencer l’échange. Le premier contact sert à préciser la situation.</p>
          </div>
          <Link href="/demande-de-devis" className="inline-flex min-h-12 items-center justify-center rounded-button bg-brand px-6 py-3 font-bold text-ink-inverse hover:bg-brand-hover">Décrire mon besoin</Link>
        </div>
      </Section>

      <BlocAppel />
    </>
  );
}
