import { services } from "@/content/services";
import { envoyerEmail } from "@/lib/email";
import { emailValide, estUnRobot, limiteEnvoiAtteinte, reponseFormulaire, texteFormulaire, verifierRequeteFormulaire } from "@/lib/formulaire-serveur";

export const runtime = "nodejs";

const servicesAutorises = new Map<string, string>([
  ["urgence-fuite", "Urgence fuite de toiture"],
  ...services.map((service) => [service.slug, service.titre] as [string, string]),
]);
const typesImages = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function POST(requete: Request) {
  try {
    const requeteInvalide = verifierRequeteFormulaire(requete, 11 * 1024 * 1024);
    if (requeteInvalide) return requeteInvalide;
    const donnees = await requete.formData();
    if (estUnRobot(donnees)) return reponseFormulaire("Votre demande a bien été envoyée.");
    if (limiteEnvoiAtteinte(requete, "devis")) return reponseFormulaire("Trop de tentatives. Réessayez dans quelques minutes.", 429);

    const nom = texteFormulaire(donnees, "nom");
    const telephone = texteFormulaire(donnees, "telephone");
    const email = texteFormulaire(donnees, "email");
    const codePostal = texteFormulaire(donnees, "codePostal");
    const service = texteFormulaire(donnees, "service");
    const message = texteFormulaire(donnees, "message");
    const serviceLibelle = servicesAutorises.get(service);

    if (!nom || !telephone || !message || !emailValide(email) || !/^\d{5}$/.test(codePostal) || !serviceLibelle) {
      return reponseFormulaire("Tous les champs obligatoires doivent être renseignés correctement.", 422);
    }
    if (nom.length > 100 || telephone.length > 30 || message.length > 5000) {
      return reponseFormulaire("Un ou plusieurs champs dépassent la longueur autorisée.", 422);
    }

    const photos = donnees.getAll("photos").filter((fichier): fichier is File => fichier instanceof File && fichier.size > 0);
    if (photos.length > 3 || photos.some((photo) => photo.size > 5 * 1024 * 1024) || photos.reduce((total, photo) => total + photo.size, 0) > 10 * 1024 * 1024 || photos.some((photo) => !typesImages.has(photo.type))) {
      return reponseFormulaire("Ajoutez au maximum 3 images JPEG, PNG ou WebP de 5 Mo chacune, sans dépasser 10 Mo au total.", 422);
    }

    const piecesJointes = await Promise.all(photos.map(async (photo, index) => ({
      filename: `photo-${index + 1}.${photo.type === "image/png" ? "png" : photo.type === "image/webp" ? "webp" : "jpg"}`,
      contentType: photo.type,
      content: Buffer.from(await photo.arrayBuffer()),
    })));

    await envoyerEmail({
      sujet: `Demande de devis : ${serviceLibelle}`,
      repondreA: email,
      piecesJointes,
      texte: `Nouvelle demande de devis depuis philipperenovation.fr\n\nNom : ${nom}\nTéléphone : ${telephone}\nE-mail : ${email}\nCode postal : ${codePostal}\nService : ${serviceLibelle}\n\nMessage :\n${message}`,
    });
    return reponseFormulaire("Votre demande de devis a bien été envoyée.");
  } catch (erreur) {
    console.error("Échec du formulaire de devis", erreur);
    return reponseFormulaire("L’envoi est momentanément indisponible. Appelez Philippe Rénovation ou réessayez plus tard.", 500);
  }
}
