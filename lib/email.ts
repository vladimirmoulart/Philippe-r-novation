import { randomUUID } from "node:crypto";
import { connect, type TLSSocket } from "node:tls";

type PieceJointe = { filename: string; content: Buffer; contentType: string };
type ReponseSmtp = { code: number; lignes: string[] };

function configurationSmtp() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "465");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  const destinataire = process.env.MAIL_TO || user;
  if (!host || !user || !pass || !destinataire || !Number.isInteger(port)) {
    throw new Error("Configuration SMTP incomplète.");
  }
  return { host, port, user, pass, destinataire };
}

function nettoyerEntete(valeur: string) {
  return valeur.replace(/[\r\n]+/g, " ").trim();
}

function encoderEntete(valeur: string) {
  return `=?UTF-8?B?${Buffer.from(nettoyerEntete(valeur)).toString("base64")}?=`;
}

function lireReponse(socket: TLSSocket): Promise<ReponseSmtp> {
  return new Promise((resolve, reject) => {
    let tampon = "";
    const nettoyer = () => {
      socket.off("data", donnees);
      socket.off("error", erreur);
      socket.off("close", fermeture);
    };
    const erreur = (cause: Error) => { nettoyer(); reject(cause); };
    const fermeture = () => erreur(new Error("Connexion SMTP interrompue."));
    const donnees = (chunk: Buffer) => {
      tampon += chunk.toString("utf8");
      const lignes = tampon.split("\r\n").filter(Boolean);
      const derniere = lignes.at(-1);
      if (derniere && /^\d{3} /.test(derniere)) {
        nettoyer();
        resolve({ code: Number(derniere.slice(0, 3)), lignes });
      }
    };
    socket.on("data", donnees);
    socket.once("error", erreur);
    socket.once("close", fermeture);
  });
}

async function commande(socket: TLSSocket, contenu: string, codesAttendus: number[]) {
  const attente = lireReponse(socket);
  socket.write(`${contenu}\r\n`);
  const reponse = await attente;
  if (!codesAttendus.includes(reponse.code)) {
    throw new Error(`Erreur SMTP ${reponse.code} : ${reponse.lignes.join(" ")}`);
  }
}

function construireMessage({ expediteur, destinataire, repondreA, sujet, texte, piecesJointes }: {
  expediteur: string; destinataire: string; repondreA?: string; sujet: string; texte: string; piecesJointes: PieceJointe[];
}) {
  const limite = `philippe-renovation-${randomUUID()}`;
  const entetes = [
    `From: ${encoderEntete("Philippe Rénovation")} <${nettoyerEntete(expediteur)}>`,
    `To: ${nettoyerEntete(destinataire)}`,
    repondreA ? `Reply-To: ${nettoyerEntete(repondreA)}` : "",
    `Subject: ${encoderEntete(sujet)}`,
    "MIME-Version: 1.0",
  ].filter(Boolean);
  if (piecesJointes.length === 0) {
    return [...entetes, "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", Buffer.from(texte).toString("base64")].join("\r\n");
  }
  const parties = [`--${limite}`, "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "", Buffer.from(texte).toString("base64")];
  for (const piece of piecesJointes) {
    const nom = nettoyerEntete(piece.filename).replace(/["\\]/g, "_");
    parties.push(`--${limite}`, `Content-Type: ${piece.contentType}; name="${nom}"`, "Content-Transfer-Encoding: base64", `Content-Disposition: attachment; filename="${nom}"`, "", piece.content.toString("base64").replace(/.{1,76}/g, "$&\r\n").trim());
  }
  parties.push(`--${limite}--`);
  return [...entetes, `Content-Type: multipart/mixed; boundary="${limite}"`, "", ...parties].join("\r\n");
}

export async function envoyerEmail({ sujet, texte, repondreA, piecesJointes = [] }: {
  sujet: string; texte: string; repondreA?: string; piecesJointes?: PieceJointe[];
}) {
  const config = configurationSmtp();
  const socket = connect({ host: config.host, port: config.port, servername: config.host, rejectUnauthorized: true });
  socket.setTimeout(20_000, () => socket.destroy(new Error("Délai SMTP dépassé.")));
  try {
    const accueilPromise = lireReponse(socket);
    await new Promise<void>((resolve, reject) => {
      socket.once("secureConnect", resolve);
      socket.once("error", reject);
    });
    const accueil = await accueilPromise;
    if (accueil.code !== 220) throw new Error(`Accueil SMTP inattendu : ${accueil.code}.`);
    await commande(socket, "EHLO philipperenovation.fr", [250]);
    await commande(socket, "AUTH LOGIN", [334]);
    await commande(socket, Buffer.from(config.user).toString("base64"), [334]);
    await commande(socket, Buffer.from(config.pass).toString("base64"), [235]);
    await commande(socket, `MAIL FROM:<${config.user}>`, [250]);
    await commande(socket, `RCPT TO:<${config.destinataire}>`, [250, 251]);
    await commande(socket, "DATA", [354]);
    const message = construireMessage({ expediteur: config.user, destinataire: config.destinataire, repondreA, sujet, texte, piecesJointes }).replace(/(^|\r\n)\./g, "$1..");
    await commande(socket, `${message}\r\n.`, [250]);
    await commande(socket, "QUIT", [221]);
  } finally {
    socket.destroy();
  }
}
