import { NextResponse } from "next/server";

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
