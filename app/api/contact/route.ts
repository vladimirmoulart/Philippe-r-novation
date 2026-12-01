import { envoyerEmail } from "@/lib/email";
import { emailValide, estUnRobot, limiteEnvoiAtteinte, reponseFormulaire, texteFormulaire, verifierRequeteFormulaire } from "@/lib/formulaire-serveur";

export const runtime = "nodejs";

export async function POST(requete: Request) {
  try {
    const requeteInvalide = verifierRequeteFormulaire(requete, 64 * 1024);
    if (requeteInvalide) return requeteInvalide;
    const donnees = await requete.formData();
    if (estUnRobot(donnees)) return reponseFormulaire("Votre message a bien été envoyé.");
    if (limiteEnvoiAtteinte(requete, "contact")) return reponseFormulaire("Trop de tentatives. Réessayez dans quelques minutes.", 429);

    const nom = texteFormulaire(donnees, "nom");
    const telephone = texteFormulaire(donnees, "telephone");
    const email = texteFormulaire(donnees, "email");
    const objet = texteFormulaire(donnees, "objet");
    const message = texteFormulaire(donnees, "message");

    if (!nom || !telephone || !objet || !message || !emailValide(email)) {
      return reponseFormulaire("Tous les champs obligatoires doivent être renseignés correctement.", 422);
    }
    if (nom.length > 100 || telephone.length > 30 || objet.length > 150 || message.length > 5000) {
      return reponseFormulaire("Un ou plusieurs champs dépassent la longueur autorisée.", 422);
    }

    await envoyerEmail({
      sujet: `Contact site : ${objet}`,
      repondreA: email,
      texte: `Nouveau message depuis philipperenovation.fr\n\nNom : ${nom}\nTéléphone : ${telephone}\nE-mail : ${email}\nObjet : ${objet}\n\nMessage :\n${message}`,
    });
    return reponseFormulaire("Votre message a bien été envoyé.");
  } catch (erreur) {
    console.error("Échec du formulaire de contact", erreur);
    return reponseFormulaire("L’envoi est momentanément indisponible. Appelez Philippe Rénovation ou réessayez plus tard.", 500);
  }
}
