"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Bouton } from "@/components/ui/bouton";
import { envoyerFormulaire } from "@/lib/formulaire-client";
import { track } from "@/lib/tracking";

export function FormulaireRappelCourt() {
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState(false);
  const [message, setMessage] = useState("");

  async function soumettre(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formulaire = event.currentTarget;

    setEnvoi(true);
    setErreur(false);
    setMessage("Envoi de votre demande en cours…");

    try {
      const confirmation = await envoyerFormulaire("/api/rappel", new FormData(formulaire));
      track("form_submit", { formulaire: "rappel_court" });
      formulaire.reset();
      setMessage(confirmation);
    } catch (cause) {
      setErreur(true);
      setMessage(cause instanceof Error ? cause.message : "Impossible d’envoyer la demande de rappel.");
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <form onSubmit={soumettre} className="grid gap-4" aria-describedby="rappel-rgpd statut-rappel" aria-busy={envoi}>
      <div>
        <label htmlFor="rappel-nom" className="mb-1 block font-bold">Nom <span aria-hidden="true">*</span></label>
        <input id="rappel-nom" name="nom" autoComplete="name" required aria-required="true" className="min-h-11 w-full rounded-button border border-border bg-surface px-3 py-2 text-ink" />
      </div>
      <div>
        <label htmlFor="rappel-telephone" className="mb-1 block font-bold">Téléphone <span aria-hidden="true">*</span></label>
        <input id="rappel-telephone" name="telephone" type="tel" autoComplete="tel" required aria-required="true" className="min-h-11 w-full rounded-button border border-border bg-surface px-3 py-2 text-ink" />
      </div>
      <div>
        <label htmlFor="rappel-creneau" className="mb-1 block font-bold">Créneau souhaité <span aria-hidden="true">*</span></label>
        <select id="rappel-creneau" name="creneau" required aria-required="true" className="min-h-11 w-full rounded-button border border-border bg-surface px-3 py-2 text-ink">
          <option value="">Choisir un créneau</option>
          <option value="Matin">Matin</option>
          <option value="Après-midi">Après-midi</option>
          <option value="Fin de journée">Fin de journée</option>
        </select>
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="rappel-site">Ne pas remplir ce champ</label>
        <input id="rappel-site" name="site" tabIndex={-1} autoComplete="off" />
      </div>
      <p id="rappel-rgpd" className="text-sm text-ink-muted">Vos informations servent uniquement à traiter votre demande de rappel. Consultez la <Link href="/politique-de-confidentialite" className="font-bold text-brand underline underline-offset-4">politique de confidentialité</Link>.</p>
      <Bouton type="submit" disabled={envoi}>{envoi ? "Envoi en cours…" : "Être rappelé"}</Bouton>
      <p id="statut-rappel" role="status" aria-live="polite" className={`min-h-6 text-sm font-bold ${erreur ? "text-error" : "text-success"}`}>{message}</p>
    </form>
  );
}
