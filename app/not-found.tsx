import Image from "next/image";
import Link from "next/link";
import { entreprise } from "@/content/entreprise";
import { LienTelephone } from "@/components/liens/lien-telephone";

const liensUtiles = [
  { href: "/services", label: "Voir nos services", texte: "Toiture, gouttière, zinguerie et façade." },
  { href: "/realisations", label: "Voir les réalisations", texte: "Découvrez une sélection de chantiers." },
  { href: "/contact", label: "Nous contacter", texte: "Posez une question ou présentez votre projet." },
] as const;

export default function Introuvable() {
  return (
    <section className="relative isolate overflow-hidden px-4 py-[var(--space-section)] text-ink-inverse sm:px-6 lg:px-8">
      <Image src="/images/accueil/couvreur-pose-tuiles-hero.webp" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-surface-dark/80" aria-hidden="true" />
      <div className="mx-auto grid min-h-[34rem] max-w-content items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <p className="mb-4 font-display text-7xl font-extrabold leading-none text-brand sm:text-8xl">404</p>
          <h1 className="mb-5 text-ink-inverse">Cette page n’existe plus</h1>
          <p className="mb-8 max-w-xl text-lg text-ink-inverse/75">L’adresse demandée est incorrecte ou la page a été déplacée. Retrouvez les principales rubriques du site ou appelez directement Philippe Rénovation.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="inline-flex min-h-12 items-center rounded-button bg-brand px-6 py-3 font-bold text-ink-inverse hover:bg-brand-hover">Retour à l’accueil</Link>
            <LienTelephone e164={entreprise.telephones.urgence.e164} contexte="404" className="inline-flex min-h-12 items-center rounded-button border border-ink-inverse/35 bg-ink-inverse/10 px-6 py-3 font-bold text-ink-inverse backdrop-blur-sm hover:bg-ink-inverse/20">Appeler le {entreprise.telephones.urgence.display}</LienTelephone>
          </div>
        </div>

        <nav aria-label="Liens utiles" className="grid gap-3">
          {liensUtiles.map((lien) => (
            <Link key={lien.href} href={lien.href} className="group rounded-card border border-ink-inverse/15 bg-ink-inverse/10 p-5 backdrop-blur-md transition-colors hover:bg-ink-inverse/15 sm:p-6">
              <span className="font-display text-xl font-extrabold text-ink-inverse group-hover:text-accent">{lien.label}</span>
              <span className="mt-2 block text-sm text-ink-inverse/65">{lien.texte}</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
