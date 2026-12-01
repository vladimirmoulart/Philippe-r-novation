# Décisions à valider

## 1. Hébergement — validé

Décision révisée le 1er décembre 2026 : application Next.js exécutée en mode serveur Node.js sur un VPS OVHcloud, derrière Caddy. Les Route Handlers traitent les formulaires ; les redirections et en-têtes seront répartis entre Next.js et Caddy.

## 2. Envoi des formulaires

Décision : les formulaires Contact, Devis et Rappel utilisent des Route Handlers Next.js et le SMTP OVH (`ssl0.ovh.net`, port 465, SSL/TLS). Les identifiants sont fournis uniquement par variables d’environnement sur le VPS.

Le formulaire de devis accepte au maximum 3 photographies JPEG, PNG ou WebP, limitées à 5 Mo chacune et 10 Mo au total. La durée de conservation des demandes reste à confirmer.

## 3. Mesure d’audience et des conversions — orientation validée

Recommandation : solution sans cookie auto-hébergée ou européenne correctement configurée, avec événements pour clics téléphoniques, devis envoyés et rappels demandés. Plausible ou Umami sont préférables à GA4 pour éviter un bandeau lourd ; le choix final dépend du contrat, de l’hébergement et de la configuration réellement retenue.

Décision : solution sans cookie, à choisir précisément en phase 6. Une abstraction `track(event, data)` sans effet est intégrée dès la phase 1.

## 4. Marque et villes — validé

Marque : « Philippe Rénovation ».

Villes : Rochegude, Bollène, Orange, Pierrelatte, Saint-Paul-Trois-Châteaux, Valréas, Vaison-la-Romaine, Nyons, Bagnols-sur-Cèze, Pont-Saint-Esprit, Suze-la-Rousse et Sainte-Cécile-les-Vignes.

Condition de publication : contenu local vérifié et au moins un élément concret propre à chaque ville. Retirer toute ville sans matière réelle plutôt que produire une page interchangeable.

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

