import { NextResponse } from "next/server";
import { URL_SITE } from "@/lib/seo";

type CompteurRequetes = { nombre: number; expiration: number };
const compteurs = new Map<string, CompteurRequetes>();
const dureeLimite = 15 * 60 * 1000;
const maximumEnvois = 10;

export function texteFormulaire(donnees: FormData, nom: string): string {
  const valeur = donnees.get(nom);
  return typeof valeur === "string" ? valeur.trim() : "";
}

export function emailValide(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 190;
}

export function reponseFormulaire(message: string, statut = 200) {
  return NextResponse.json({ message }, { status: statut, headers: { "Cache-Control": "no-store" } });
}

export function estUnRobot(donnees: FormData): boolean {
  return texteFormulaire(donnees, "site") !== "";
}

export function verifierRequeteFormulaire(requete: Request, tailleMaximale: number) {
  const origine = requete.headers.get("origin");
  const originesAutorisees = new Set([URL_SITE, "https://www.philipperenovation.fr"]);
  const origineLocale = origine ? /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origine) : false;
  if (origine && !originesAutorisees.has(origine) && !origineLocale) {
    return reponseFormulaire("Origine de la requête refusée.", 403);
  }

  const typeContenu = requete.headers.get("content-type") ?? "";
  if (!typeContenu.startsWith("multipart/form-data")) {
    return reponseFormulaire("Format de requête invalide.", 415);
  }

  const longueur = Number(requete.headers.get("content-length") ?? "0");
  if (!Number.isFinite(longueur) || longueur < 0 || longueur > tailleMaximale) {
    return reponseFormulaire("La demande envoyée est trop volumineuse.", 413);
  }

  return null;
}

export function limiteEnvoiAtteinte(requete: Request, formulaire: string): boolean {
  const maintenant = Date.now();
  if (compteurs.size > 1000) {
    for (const [cle, compteur] of compteurs) {
      if (compteur.expiration <= maintenant) compteurs.delete(cle);
    }
  }

  const ip = requete.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || requete.headers.get("x-real-ip")
    || "inconnue";
  const cle = `${formulaire}:${ip}`;
  const compteur = compteurs.get(cle);
  if (!compteur || compteur.expiration <= maintenant) {
    compteurs.set(cle, { nombre: 1, expiration: maintenant + dureeLimite });
    return false;
  }

  compteur.nombre += 1;
  return compteur.nombre > maximumEnvois;
}
