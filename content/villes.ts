import donneesVilles from "@/content/villes.json";

export const departementsVilles = ["Drôme", "Vaucluse", "Gard"] as const;

export type DepartementVille = (typeof departementsVilles)[number];

export type Ville = {
  slug: string;
  service: "Couvreur";
  ville: string;
  cp: string;
  departement: DepartementVille;
  trajet: string;
  specificite_locale: string;
  accroche: string;
};

function estVille(valeur: unknown): valeur is Ville {
  if (!valeur || typeof valeur !== "object") return false;
  const ville = valeur as Record<string, unknown>;
  return (
    typeof ville.slug === "string" &&
    ville.service === "Couvreur" &&
    typeof ville.ville === "string" &&
    typeof ville.cp === "string" &&
    departementsVilles.includes(ville.departement as DepartementVille) &&
    typeof ville.trajet === "string" &&
    typeof ville.specificite_locale === "string" &&
    typeof ville.accroche === "string"
  );
}

if (!Array.isArray(donneesVilles) || !donneesVilles.every(estVille)) {
  throw new Error("Le fichier content/villes.json contient une commune invalide.");
}

export const villes: readonly Ville[] = donneesVilles;

export function getVilleParSlug(slug: string) {
  return villes.find((ville) => ville.slug === slug);
}

export function getVillesParDepartement(departement: DepartementVille) {
  return villes.filter((ville) => ville.departement === departement);
}

export function getVillesProches(villeCourante: Ville, limite = 4) {
  const memeDepartement = getVillesParDepartement(villeCourante.departement);
  const position = memeDepartement.findIndex((ville) => ville.slug === villeCourante.slug);

  return Array.from({ length: Math.min(limite, memeDepartement.length - 1) }, (_, index) => {
    const decalage = index + 1;
    return memeDepartement[(position + decalage) % memeDepartement.length];
  });
}
