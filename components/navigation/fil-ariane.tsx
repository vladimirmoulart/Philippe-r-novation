import Link from "next/link";
import { URL_SITE } from "@/lib/seo";

export type ElementFilAriane = { label: string; href?: string };

export function FilAriane({ elements, inverse = false, cheminCourant }: { elements: ElementFilAriane[]; inverse?: boolean; cheminCourant?: string }) {
  const donneesStructurees = cheminCourant ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: URL_SITE },
      ...elements.map((element, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: element.label,
        item: `${URL_SITE}${element.href ?? cheminCourant}`,
      })),
    ],
  } : null;

  return (
    <>
      {donneesStructurees ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(donneesStructurees).replace(/</g, "\\u003c") }} /> : null}
      <nav aria-label="Fil d’Ariane" className={`text-sm ${inverse ? "text-ink-inverse/75" : "text-ink-muted"}`}>
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="underline-offset-4 hover:underline">Accueil</Link></li>
          {elements.map((element) => (
            <li key={element.label} className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              {element.href ? <Link href={element.href} className="underline-offset-4 hover:underline">{element.label}</Link> : <span aria-current="page">{element.label}</span>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
