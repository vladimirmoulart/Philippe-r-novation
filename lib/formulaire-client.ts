export async function envoyerFormulaire(endpoint: string, donnees: FormData): Promise<string> {
  const reponse = await fetch(endpoint, {
    method: "POST",
    body: donnees,
    headers: { Accept: "application/json" },
  });
  const contenu = await reponse.text();
  let resultat: { message?: string } = {};

  try {
    resultat = JSON.parse(contenu) as { message?: string };
  } catch {
    throw new Error("Le serveur n’a pas renvoyé une réponse valide. Réessayez dans quelques instants.");
  }

  if (!reponse.ok) throw new Error(resultat.message || "L’envoi a échoué.");
  return resultat.message || "Votre demande a bien été envoyée.";
}
