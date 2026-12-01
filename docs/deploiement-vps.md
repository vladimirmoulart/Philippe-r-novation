# Déploiement sur le VPS OVH

Le site utilise désormais le serveur Node.js de Next.js. Il ne faut plus publier le dossier `out/` ni servir le projet comme un site statique.

## Variables d’environnement

Créer un fichier `.env.production.local` sur le VPS, à la racine du projet :

```dotenv
SMTP_HOST=ssl0.ovh.net
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=contact@philipperenovation.fr
SMTP_PASSWORD=mot_de_passe_de_la_boite
MAIL_TO=contact@philipperenovation.fr
```

Ce fichier est ignoré par Git. Le mot de passe ne doit jamais être ajouté au dépôt.

## Installation et démarrage

```bash
npm ci
npm run build
npm run start -- --hostname 127.0.0.1 --port 3000
```

Le processus Node.js doit être maintenu actif par le gestionnaire de services du VPS (par exemple systemd ou PM2) et redémarré après chaque déploiement.

## Caddy

Le bloc du domaine doit transmettre toutes les requêtes au serveur Next.js :

```caddyfile
philipperenovation.fr, www.philipperenovation.fr {
    reverse_proxy 127.0.0.1:3000
}
```

Après modification, valider puis recharger Caddy. Les routes `/api/contact`, `/api/devis` et `/api/rappel` doivent répondre depuis Next.js.

## Vérification

Après déploiement :

1. envoyer un formulaire de contact ;
2. contrôler la réception sur `contact@philipperenovation.fr` ;
3. répondre au message pour vérifier que le champ `Reply-To` reprend l’adresse du visiteur ;
4. tester une demande de devis avec une petite image jointe.
