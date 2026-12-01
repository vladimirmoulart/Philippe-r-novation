import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { BarreMobile } from "@/components/layout/barre-mobile";
import { BoutonRetourHaut } from "@/components/layout/bouton-retour-haut";
import { RetourHautNavigation } from "@/components/navigation/retour-haut-navigation";
import { entreprise } from "@/content/entreprise";
import { IMAGE_PARTAGE, URL_SITE } from "@/lib/seo";

const montserrat = localFont({
  src: "./fonts/montserrat-latin-variable.woff2",
  variable: "--font-montserrat",
  display: "swap",
  weight: "600 800",
});

const roboto = localFont({
  src: "./fonts/roboto-latin-variable.woff2",
  variable: "--font-roboto",
  display: "swap",
  weight: "400 700",
});

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITE),
  title: {
    default: "Couvreur à Rochegude – Toiture, zinguerie, façade | Philippe Rénovation",
    template: "%s | Philippe Rénovation",
  },
  description: "Philippe Rénovation intervient à Rochegude et aux alentours pour vos travaux de toiture, zinguerie et façade, ainsi que pour les urgences de fuite.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Philippe Rénovation",
    title: "Philippe Rénovation, couvreur à Rochegude",
    description: "Toiture, zinguerie, façade et urgence fuite à Rochegude et aux alentours.",
    url: "/",
    images: [{ url: IMAGE_PARTAGE, width: 1500, height: 1000, alt: "Artisan couvreur posant des tuiles sur une toiture" }],
  },
};

const entrepriseJsonLd = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  "@id": `${URL_SITE}/#entreprise`,
  name: entreprise.nom,
  legalName: entreprise.nomJuridique,
  url: URL_SITE,
  image: `${URL_SITE}${IMAGE_PARTAGE}`,
  logo: `${URL_SITE}/images/logo/logo-philippe-renovation.png`,
  email: entreprise.email,
  telephone: [entreprise.telephones.fixe.e164, entreprise.telephones.urgence.e164],
  identifier: entreprise.siret,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${entreprise.adresse.voie}, ${entreprise.adresse.complement}`,
    postalCode: entreprise.adresse.codePostal,
    addressLocality: entreprise.adresse.ville,
    addressCountry: "FR",
  },
  areaServed: ["Drôme", "Gard", "Vaucluse", "Ardèche", "Bouches-du-Rhône"].map((name) => ({ "@type": "AdministrativeArea", name })),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "19:45",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${montserrat.variable} ${roboto.variable}`}>
      <body id="haut-de-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(entrepriseJsonLd).replace(/</g, "\\u003c") }} />
        <RetourHautNavigation />
        <a href="#contenu-principal" className="fixed left-3 top-3 z-[100] -translate-y-24 rounded-button bg-surface-dark px-4 py-3 font-bold text-ink-inverse focus:translate-y-0">Aller au contenu</a>
        <Header />
        <main id="contenu-principal" tabIndex={-1}>{children}</main>
        <Footer />
        <BarreMobile />
        <BoutonRetourHaut />
      </body>
    </html>
  );
}
