"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Bouton } from "@/components/ui/bouton";
import { track } from "@/lib/tracking";

const champ = "min-h-11 w-full rounded-button border border-border bg-surface px-3 py-2 text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

type EtatEnvoi = "repos" | "envoi" | "succes" | "erreur";

export function FormulaireContact() {
  const [etat, setEtat] = useState<EtatEnvoi>("repos");
  const [messageStatut, setMessageStatut] = useState("");

  async function soumettre(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formulaire = event.currentTarget;

    if (window.location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(window.location.hostname)) {
      setEtat("erreur");
      setMessageStatut("L’envoi ne peut pas être testé dans l’aperçu local Next.js, car celui-ci n’exécute pas PHP. Testez le formulaire après déploiement sur l’hébergement PHP.");
      return;
    }

    setEtat("envoi");
    setMessageStatut("Envoi de votre message en cours…");

    try {
      const reponse = await fetch("/formulaire-contact.php", {
        method: "POST",
        body: new FormData(formulaire),
        headers: { Accept: "application/json" },
      });
      const contenu = await reponse.text();
      let resultat: { message?: string } = {};

      try {
        resultat = JSON.parse(contenu) as { message?: string };
      } catch {
        throw new Error("Le serveur n’a pas renvoyé une réponse valide. Vérifiez que PHP est activé sur l’hébergement.");
      }

      if (!reponse.ok) throw new Error(resultat.message || "L’envoi a échoué.");

      track("form_submit", { formulaire: "contact" });
      formulaire.reset();
      setEtat("succes");
      setMessageStatut(resultat.message || "Votre message a bien été envoyé.");
    } catch (erreur) {
      setEtat("erreur");
      setMessageStatut(erreur instanceof Error && erreur.message !== "The string did not match the expected pattern."
        ? erreur.message
        : "Impossible de joindre le point d’envoi du formulaire. Vérifiez le déploiement PHP ou contactez-nous par téléphone.");
    }
  }

  return (
    <form onSubmit={soumettre} className="grid gap-5" aria-describedby="contact-rgpd contact-statut" aria-busy={etat === "envoi"}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-nom" className="mb-1 block font-bold">Nom <span aria-hidden="true">*</span></label>
          <input id="contact-nom" name="nom" autoComplete="name" required aria-required="true" maxLength={100} className={champ} />
        </div>
        <div>
          <label htmlFor="contact-telephone" className="mb-1 block font-bold">Téléphone <span aria-hidden="true">*</span></label>
          <input id="contact-telephone" name="telephone" type="tel" autoComplete="tel" required aria-required="true" maxLength={30} className={champ} />
        </div>
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-1 block font-bold">E-mail <span aria-hidden="true">*</span></label>
        <input id="contact-email" name="email" type="email" autoComplete="email" required aria-required="true" maxLength={190} className={champ} />
      </div>
      <div>
        <label htmlFor="contact-objet" className="mb-1 block font-bold">Objet <span aria-hidden="true">*</span></label>
        <input id="contact-objet" name="objet" required aria-required="true" maxLength={150} className={champ} />
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1 block font-bold">Votre message <span aria-hidden="true">*</span></label>
        <textarea id="contact-message" name="message" rows={6} required aria-required="true" maxLength={5000} className={champ} />
      </div>
      <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="contact-site">Ne pas remplir ce champ</label>
        <input id="contact-site" name="site" tabIndex={-1} autoComplete="off" />
      </div>
      <p id="contact-rgpd" className="text-sm text-ink-muted">
        Vos informations servent uniquement à répondre à votre demande. Consultez notre <Link href="/politique-de-confidentialite" className="font-bold text-brand underline underline-offset-4">politique de confidentialité</Link>.
      </p>
      <Bouton type="submit" disabled={etat === "envoi"}>{etat === "envoi" ? "Envoi en cours…" : "Envoyer le message"}</Bouton>
      <p id="contact-statut" role="status" aria-live="polite" className={`min-h-6 text-sm font-bold ${etat === "erreur" ? "text-error" : etat === "succes" ? "text-success" : "text-ink-muted"}`}>{messageStatut}</p>
    </form>
  );
}
