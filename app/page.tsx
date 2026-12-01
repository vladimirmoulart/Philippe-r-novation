import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { hydrofugeAccueil, pointsToitureAccueil, presentationAccueil } from "@/content/accueil";
import { entreprise } from "@/content/entreprise";
import { realisations } from "@/content/realisations";
import { getServicesParUnivers, universServices } from "@/content/services";
import { BlocAppel } from "@/components/blocs/bloc-appel";
import { CarteZoneIntervention } from "@/components/cartographie/carte-zone-intervention";
import { LienTelephone } from "@/components/liens/lien-telephone";
import { LienDevis } from "@/components/liens/lien-devis";
import { Section } from "@/components/ui/section";
import { creerMetadata } from "@/lib/seo";

export const metadata: Metadata = creerMetadata({
  titre: "Couvreur à Rochegude – Toiture, zinguerie, façade | Philippe Rénovation",
  description: "Philippe Rénovation intervient à Rochegude et aux alentours pour vos travaux de toiture, zinguerie et façade, ainsi que pour les urgences de fuite.",
  chemin: "/",
});

export default function Accueil() {
  const selectionRealisations = realisations.slice(0, 3);
  const horairesAccueil = entreprise.horaires;

  return (
    <>
      <Section className="hero-modern relative overflow-hidden bg-surface-dark text-ink-inverse">
        <Image
          src="/images/accueil/couvreur-pose-tuiles-hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-surface-dark/65" aria-hidden="true" />
        <div className="relative z-10 grid min-h-[36rem] items-center gap-12 py-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(20rem,0.65fr)] lg:py-16">
          <div className="max-w-4xl">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-inverse/20 bg-ink-inverse/10 px-4 py-2 text-sm font-bold text-ink-inverse">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              Artisan à Rochegude
            </p>
            <h1 className="mb-7 max-w-4xl tracking-[-0.035em]">Couvreur à Rochegude <span className="text-accent">—</span> Urgence fuite 7 j/7</h1>
            <p className="mb-9 max-w-2xl text-[var(--font-size-lead)] text-ink-inverse/80">Toiture, gouttière, zinguerie et façade dans le secteur de Rochegude.</p>
            <div className="flex flex-wrap gap-3">
              <LienTelephone e164={entreprise.telephones.urgence.e164} contexte="hero_accueil" className="inline-flex min-h-12 items-center rounded-button bg-brand px-6 py-3 font-bold text-ink-inverse shadow-raised transition-[transform,background-color,box-shadow] hover:-translate-y-0.5 hover:bg-brand-hover">Appeler maintenant</LienTelephone>
              <LienDevis contexte="hero_accueil" className="inline-flex min-h-12 items-center rounded-button border border-ink-inverse/35 bg-ink-inverse/10 px-6 py-3 font-bold text-ink-inverse backdrop-blur-sm transition-colors hover:bg-ink-inverse/20">Demander un devis</LienDevis>
            </div>
          </div>

          <aside className="rounded-card border border-ink-inverse/15 bg-ink-inverse/10 p-6 shadow-raised backdrop-blur-md sm:p-8" aria-label="Contact rapide">
            <p className="mb-2 text-sm font-bold text-ink-inverse/65">Besoin d’une intervention ?</p>
            <p className="mb-5 font-display text-2xl font-extrabold">Un contact direct, sans intermédiaire.</p>
            <LienTelephone e164={entreprise.telephones.urgence.e164} contexte="carte_hero" className="mb-7 block font-display text-2xl font-extrabold text-ink-inverse underline decoration-brand decoration-2 underline-offset-8">{entreprise.telephones.urgence.display}</LienTelephone>
            <div className="grid gap-3 border-t border-ink-inverse/15 pt-5 text-sm text-ink-inverse/75">
              {horairesAccueil.map((horaire) => (
                <div key={horaire.jours} className="flex items-start justify-between gap-4">
                  <span>{horaire.jours}</span><strong className="text-right text-ink-inverse">{horaire.heures}</strong>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </Section>

      <section className="border-b border-border bg-surface px-4 sm:px-6 lg:px-8" aria-label="Repères sur Philippe Rénovation">
        <div className="mx-auto grid max-w-content divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <div className="flex flex-col items-center justify-center px-6 py-7 text-center">
            <div className="flex items-center gap-3">
              <Image src="/images/logo/logo-google.svg" alt="Google" width={34} height={34} />
              <p className="font-display text-3xl font-extrabold text-brand">5/5</p>
            </div>
            <div className="mt-1 flex gap-1 text-xl leading-none text-rating" aria-hidden="true">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
            <p className="mt-2 text-xs text-ink-muted">Note de cinq étoiles sur cinq</p>
            <p className="mt-1 text-sm font-bold text-ink-muted">avis clients</p>
          </div>
          <div className="flex flex-col items-center justify-center px-6 py-7 text-center">
            <p className="font-display text-3xl font-extrabold text-brand">7 j/7</p>
            <p className="mt-1 text-sm font-bold text-ink-muted">urgences fuite de toiture</p>
          </div>
          <div className="flex flex-col items-center justify-center px-6 py-7 text-center">
            <p className="font-display text-3xl font-extrabold text-brand">3 domaines</p>
            <p className="mt-1 text-sm font-bold text-ink-muted">toiture, zinguerie et façade</p>
          </div>
          <div className="flex flex-col items-center justify-center px-6 py-7 text-center">
            <p className="font-display text-3xl font-extrabold text-brand">5 départements</p>
            <p className="mt-1 text-sm font-bold text-ink-muted">Drôme, Gard, Vaucluse, Ardèche et Bouches-du-Rhône</p>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid overflow-hidden rounded-card border border-border bg-surface shadow-card lg:grid-cols-[minmax(20rem,0.75fr)_minmax(0,1.25fr)]">
          <div className="relative flex flex-col justify-between overflow-hidden bg-brand p-8 text-ink-inverse sm:p-10 lg:p-12">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-ink-inverse/15" aria-hidden="true" />
            <div className="absolute -bottom-16 -right-10 h-48 w-48 rounded-full bg-ink-inverse/10" aria-hidden="true" />
            <div className="relative z-10">
              <p className="mb-4 text-sm font-extrabold text-ink-inverse/75">{presentationAccueil.surtitre}</p>
              <h2 className="max-w-lg tracking-[-0.025em] text-ink-inverse">{presentationAccueil.titre}</h2>
            </div>
            <Link href="/a-propos" className="relative z-10 mt-10 inline-flex min-h-11 self-start items-center rounded-button bg-surface px-5 py-2.5 font-bold text-ink hover:bg-surface-muted">Découvrir Philippe Rénovation</Link>
          </div>
          <div className="p-8 sm:p-10 lg:p-12">
            <div className="grid gap-4 text-lg text-ink-muted">
              {presentationAccueil.paragraphes.map((paragraphe) => <p key={paragraphe}>{paragraphe}</p>)}
            </div>
            <ol className="mt-10 grid gap-6 border-t border-border pt-8 md:grid-cols-3" aria-label="Les engagements de Philippe Rénovation">
              {presentationAccueil.engagements.map((engagement, index) => (
                <li key={engagement.titre}>
                  <p className="mb-3 text-sm font-extrabold text-brand">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mb-2 text-xl">{engagement.titre}</h3>
                  <p className="text-sm leading-6 text-ink-muted">{engagement.texte}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section className="bg-surface-muted">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-extrabold text-brand">Nos services</p>
            <h2 className="mb-4 tracking-[-0.025em]">Une réponse adaptée à chaque partie du bâtiment</h2>
            <p className="text-lg text-ink-muted">Trois thèmes principaux présentent les métiers de Philippe Rénovation.</p>
          </div>
          <Link href="/services" className="inline-flex min-h-11 items-center self-start font-bold text-brand underline-offset-4 hover:underline">Voir tous les services</Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {universServices.map((univers, index) => {
            const prestations = getServicesParUnivers(univers.slug);
            const image = prestations.find((service) => service.image)?.image;

            return (
              <Link
                key={univers.slug}
                href={`/services/${univers.slug}`}
                className="group relative isolate flex min-h-[30rem] overflow-hidden rounded-card bg-surface-dark text-ink-inverse shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-raised focus-visible:-translate-y-1"
                aria-label={`Découvrir le thème ${univers.titre}`}
              >
                {image ? (
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105"
                  />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/55 to-surface-dark/10 transition-colors duration-300 group-hover:from-surface-dark" aria-hidden="true" />
                <div className="relative z-10 flex w-full flex-col justify-end p-7 sm:p-8">
                  <div className="mb-auto flex items-start justify-between gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-ink-inverse/25 bg-surface-dark/45 font-display text-sm font-extrabold backdrop-blur-md">{String(index + 1).padStart(2, "0")}</span>
                    <span className="rounded-full border border-ink-inverse/20 bg-surface-dark/45 px-3 py-1.5 text-xs font-bold backdrop-blur-md">{prestations.length} prestations</span>
                  </div>
                  <h3 className="mb-3 text-3xl text-ink-inverse">{univers.titre}</h3>
                  <p className="mb-7 max-w-md text-ink-inverse/75">{univers.resume}</p>
                  <span className="inline-flex min-h-11 w-fit items-center rounded-button bg-brand px-5 py-2.5 font-bold text-ink-inverse transition-colors group-hover:bg-brand-hover">Découvrir le thème<span className="sr-only"> {univers.titre}</span></span>
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      <Section className="bg-surface-dark text-ink-inverse">
        <div className="max-w-4xl">
            <p className="mb-3 text-sm font-extrabold text-accent">{hydrofugeAccueil.surtitre}</p>
            <h2 className="mb-6 text-ink-inverse tracking-[-0.025em]">{hydrofugeAccueil.titre}</h2>
            <div className="grid gap-4 text-lg text-ink-inverse/75">
              {hydrofugeAccueil.paragraphes.map((paragraphe) => <p key={paragraphe}>{paragraphe}</p>)}
            </div>
            <Link href="/services/toiture" className="mt-8 inline-flex min-h-11 items-center rounded-button bg-brand px-6 py-3 font-bold text-ink-inverse hover:bg-brand-hover">Découvrir l’entretien de toiture</Link>
        </div>
      </Section>

      <Section>
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-extrabold text-brand">Toiture Drôme, Gard et Vaucluse</p>
          <h2 className="mb-4 tracking-[-0.025em]">Une toiture considérée dans son ensemble</h2>
          <p className="text-lg text-ink-muted">Une intervention cohérente tient compte de la structure, de la couverture, des fixations et de l’évacuation des eaux pluviales.</p>
        </div>
        <div className="grid items-center gap-6 xl:grid-cols-[minmax(13rem,0.75fr)_minmax(26rem,1.5fr)_minmax(13rem,0.75fr)] xl:gap-8">
          <div className="order-2 grid gap-5 sm:grid-cols-2 xl:order-1 xl:grid-cols-1">
            {pointsToitureAccueil.slice(0, 2).map((point, index) => (
              <article key={point.titre} className="rounded-card border border-border bg-surface p-6 shadow-card xl:text-right">
                <p className="mb-3 text-sm font-extrabold text-brand">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mb-3 text-2xl">{point.titre}</h3>
                <p className="text-ink-muted">{point.texte}</p>
              </article>
            ))}
          </div>
          <div className="relative order-1 overflow-hidden rounded-card bg-brand-subtle px-3 pb-2 pt-8 xl:order-2">
            <div className="absolute inset-x-10 bottom-5 h-24 rounded-full bg-brand/10 blur-2xl" aria-hidden="true" />
            <Image
              src="/images/accueil/schema-toiture-charpente-zinguerie.png"
              alt="Schéma d’une maison montrant la charpente, la couverture et les éléments de toiture"
              width={707}
              height={428}
              sizes="(min-width: 1280px) 45vw, 100vw"
              className="relative z-10 h-auto w-full"
            />
          </div>
          <div className="order-3 grid gap-5 sm:grid-cols-2 xl:grid-cols-1">
            {pointsToitureAccueil.slice(2).map((point, index) => (
              <article key={point.titre} className="rounded-card border border-border bg-surface p-6 shadow-card">
                <p className="mb-3 text-sm font-extrabold text-brand">{String(index + 3).padStart(2, "0")}</p>
                <h3 className="mb-3 text-2xl">{point.titre}</h3>
                <p className="text-ink-muted">{point.texte}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-extrabold text-brand">Nos réalisations</p>
            <h2 className="mb-4 tracking-[-0.025em]">Un aperçu de nos chantiers</h2>
            <p className="text-lg text-ink-muted">Les réalisations sont publiées avec leur ville et la nature des travaux après validation des photographies.</p>
          </div>
          <Link href="/realisations" className="inline-flex min-h-11 items-center self-start font-bold text-brand underline-offset-4 hover:underline">Voir toutes les réalisations</Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {selectionRealisations.map((realisation) => (
            <article key={realisation.slug} className="group overflow-hidden rounded-card border border-border bg-surface shadow-card transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-brand/35 hover:shadow-raised">
              <div className="aspect-[4/3] overflow-hidden bg-surface-muted">
                <Image src={realisation.photo.src} alt={realisation.photo.alt} width={realisation.photo.largeur} height={realisation.photo.hauteur} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              </div>
              <div className="p-6">
                <p className="mb-3 text-sm font-bold text-brand">{realisation.categorie} · {realisation.ville}</p>
                <h3 className="mb-3">{realisation.titre}</h3>
                <p className="text-ink-muted">{realisation.resume}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <BlocAppel />
      <CarteZoneIntervention />
    </>
  );
}
