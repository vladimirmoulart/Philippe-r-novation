import { envoyerEmail } from "@/lib/email";
import { estUnRobot, reponseFormulaire, texteFormulaire } from "@/lib/formulaire-serveur";

export const runtime = "nodejs";

const creneauxAutorises = ["Matin", "Après-midi", "Fin de journée"];

export async function POST(requete: Request) {
  try {
    const donnees = await requete.formData();
    if (estUnRobot(donnees)) return reponseFormulaire("Votre demande a bien été envoyée.");

    const nom = texteFormulaire(donnees, "nom");
    const telephone = texteFormulaire(donnees, "telephone");
    const creneau = texteFormulaire(donnees, "creneau");
    if (!nom || !telephone || !creneauxAutorises.includes(creneau) || nom.length > 100 || telephone.length > 30) {
      return reponseFormulaire("Tous les champs obligatoires doivent être renseignés correctement.", 422);
    }

    await envoyerEmail({
      sujet: "Demande de rappel depuis le site",
      texte: `Nouvelle demande de rappel depuis philipperenovation.fr\n\nNom : ${nom}\nTéléphone : ${telephone}\nCréneau souhaité : ${creneau}`,
    });
    return reponseFormulaire("Votre demande de rappel a bien été envoyée.");
  } catch (erreur) {
    console.error("Échec du formulaire de rappel", erreur);
    return reponseFormulaire("L’envoi est momentanément indisponible. Appelez Philippe Rénovation ou réessayez plus tard.", 500);
  }
}
