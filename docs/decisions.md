# Décisions à valider

## 1. Hébergement — validé

Décision révisée le 1er décembre 2026 : application Next.js exécutée en mode serveur Node.js sur un VPS OVHcloud, derrière Caddy. Les Route Handlers traitent les formulaires ; les redirections et en-têtes seront répartis entre Next.js et Caddy.

## 2. Envoi des formulaires

Décision : les formulaires Contact, Devis et Rappel utilisent des Route Handlers Next.js et le SMTP OVH (`ssl0.ovh.net`, port 465, SSL/TLS). Les identifiants sont fournis uniquement par variables d’environnement sur le VPS.

Le formulaire de devis accepte au maximum 3 photographies JPEG, PNG ou WebP, limitées à 5 Mo chacune et 10 Mo au total. La durée de conservation des demandes reste à confirmer.

## 3. Mesure d’audience et des conversions — orientation validée

Recommandation : solution sans cookie auto-hébergée ou européenne correctement configurée, avec événements pour clics téléphoniques, devis envoyés et rappels demandés. Plausible ou Umami sont préférables à GA4 pour éviter un bandeau lourd ; le choix final dépend du contrat, de l’hébergement et de la configuration réellement retenue.

Décision : solution sans cookie, à choisir précisément en phase 6. Une abstraction `track(event, data)` sans effet est intégrée dès la phase 1.

## 4. Marque et villes — décision révisée

Marque : « Philippe Rénovation ».

Décision révisée le 17 décembre 2026 : publication de 60 pages locales à partir du fichier de données fourni par le client, réparties à parts égales entre la Drôme, le Vaucluse et le Gard. Chaque page reprend l’accroche, le temps de trajet et la spécificité locale transmis pour la commune, avec une URL canonique courte au format `/couvreur-ville`.

Les pages sont rassemblées dans `/zones-intervention` et reliées entre elles par département. Les affirmations locales et temps de trajet proviennent du fichier fourni le 17 décembre 2026 et n’ont pas été vérifiés indépendamment.

## 5. Regroupement des services — décision révisée

Décision révisée : trois pages thématiques au lieu de pages dédiées à chaque sous-métier, plus la page autonome d’urgence.

- Toiture : pose, rénovation, changement de tuiles, charpente, fenêtre de toit, cheminée, nettoyage, protection et réparation.
- Urgence fuite : page conversion distincte.
- Gouttière et zinguerie : pose, nettoyage, réparation et zinguerie.
- Façade : ravalement, nettoyage et protection.

Les 10 métiers retenus restent présentés comme sections internes non cliquables. Les anciennes pages consacrées à la peinture redirigeront vers la vue d’ensemble des services, sauf la peinture sur tuile rattachée à la toiture.

## 6. Questions complémentaires indispensables

- Confirmer les horaires et le périmètre réel d’intervention.
- Choisir la procédure de publication des avis conforme à l’article L111-7-2.
- Confirmer si « devis gratuit » peut être affirmé partout.
- Déterminer si une page dédiée « Réparation de toiture » et la page « Urgence fuite » doivent coexister.
- Confirmer le propriétaire du domaine, l’accès DNS et le plan de bascule.
- Fournir la copie WordPress ou un export sitemap/médiathèque.

## Points non vérifiés

- Coûts et contraintes contractuelles des prestataires.
- Offre OVHcloud exacte et localisation contractuelle du centre de données.
- Volume mensuel des formulaires et des photos.
- Besoin d’un tableau de bord d’audience partagé.

## 7. SEO technique — réalisé le 1er décembre 2026

- Domaine canonique unique : `https://philipperenovation.fr`.
- `sitemap.xml` et `robots.txt` générés par les conventions de métadonnées Next.js.
- Canonical, titre, description et Open Graph uniques sur chaque page indexable.
- Données structurées `RoofingContractor` globales, `BreadcrumbList` sur les pages internes et `FAQPage` sur les pages concernées.
- Page 404 utile avec retour vers l’accueil, les services, les réalisations, le contact et le téléphone d’urgence.
- Les routes `/api/` sont exclues de l’exploration.

## 8. Sécurité applicative — renforcée le 1er décembre 2026

- En-têtes générés par Next.js : CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`, COOP et désactivation du DNS prefetch.
- Version du framework masquée avec `poweredByHeader: false`.
- Formulaires protégés par contrôle d’origine, contrôle du type de contenu, limite de taille avant lecture, honeypot et limitation par IP.
- La CSP n’autorise la carte Google que dans une iframe déclenchée volontairement par le visiteur.
- Next.js et `eslint-config-next` ont été mis à jour vers la version figée `16.4.6` le 1er décembre 2026.

