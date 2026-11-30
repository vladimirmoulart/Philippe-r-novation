# Décisions à valider

## 1. Hébergement — validé

Décision révisée le 21 novembre 2026 : export statique Next.js sur un hébergement OVHcloud. Aucun traitement serveur Next ; redirections et en-têtes dans `.htaccess`. Le formulaire de contact utilise un point d’envoi PHP copié avec l’export statique.

## 2. Envoi des formulaires

Décision partielle : le formulaire de contact est envoyé par le serveur PHP de l’hébergement vers `contact@philipperenovation.fr`, avec validation serveur et honeypot. Le bon fonctionnement de `mail()` et l’authentification du domaine devront être testés sur l’hébergement réel.

Restent à choisir pour le formulaire de devis : traitement des photographies, taille/nombre de fichiers, durée de conservation et éventuels sous-traitants.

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

