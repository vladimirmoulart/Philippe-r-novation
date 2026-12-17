# Plan cible et redirections

## Arborescence cible proposée

- `/` — Accueil.
- `/urgence-fuite-toiture` — Urgence fuite 7 j/7.
- `/services` — Vue d’ensemble.
- `/services/toiture` — pose, rénovation, charpente, fenêtre de toit, cheminée, entretien et réparation présentés sur une page unique.
- `/services/gouttiere-zinguerie` — gouttière et zinguerie sur une page unique.
- `/services/facade` — ravalement, nettoyage et protection sur une page unique.

Les 10 métiers retenus restent des données structurées et des sections éditoriales, sans route individuelle.
- `/zones-intervention` — index des 60 communes fournies, regroupées par département.
- 60 pages locales canoniques au format `/couvreur-ville`, générées depuis `content/villes.json`.
- `/realisations`.
- `/demande-de-devis`.
- `/etre-rappele`.
- `/a-propos`.
- `/contact`.
- `/mentions-legales`.
- `/politique-de-confidentialite`.
- `/404` — route technique rendue par Next.js.

Chaque page locale reprend au minimum une accroche, une indication de trajet et une spécificité communale fournies par le client. Les réalisations ne sont associées à une commune que lorsqu’elles sont confirmées dans les données de réalisations.

## Gabarits

### Global

En-tête avec appel et devis, navigation clavier, fil d’Ariane hors accueil, pied de page sans titres artificiels pour les communes, barre mobile fixe « Appeler | Devis », puis bloc final appel + formulaire court.

### Accueil

Héros local et urgence sans slider, univers de services, déroulé d’intervention, zone réelle, réalisations vérifiées, page d’avis documentés, garanties factuelles, urgence, FAQ et appel à l’action.

### Service

H1 unique, besoin client, situations prises en charge, diagnostic et déroulé, prix `[À FOURNIR]`, garanties factuelles, réalisations liées, zone, FAQ, appel et formulaire court.

### Réalisation

Ville, date, besoin, travaux, matériaux si confirmés, photos réelles avec légendes. Aucune image de banque.

### Formulaire

Labels visibles, validation accessible, consentement informé, honeypot, limites de pièces jointes, politique liée et page de confirmation mesurable sans traceur intrusif.

## Plan de redirections 301

| Ancienne source | Nouvelle destination |
|---|---|
| `/services/pose-de-toiture/` | `/services/toiture` |
| `/services/renovation-de-toiture/` | `/services/toiture` |
| `/services/changement-de-tuile/` | `/services/toiture` |
| `/services/nettoyage-de-toiture/` | `/services/toiture` |
| `/services/traitement-hydrofuge/` | `/services/toiture` |
| `/services/peinture-sur-tuile/` | `/services/toiture` |
| `/services/isolation-de-toiture/` | `/services/toiture` |
| `/services/reparation-fuite-de-toiture/` | `/urgence-fuite-toiture` |
| `/services/pose-de-velux/` | `/services/toiture` |
| `/services/charpente/` | `/services/toiture` |
| `/services/reparation-cheminee/` | `/services/toiture` |
| `/services/pose-de-gouttiere/` | `/services/gouttiere-zinguerie` |
| `/services/nettoyage-de-gouttiere/` | `/services/gouttiere-zinguerie` |
| `/services/zingerie/` | `/services/gouttiere-zinguerie` |
| `/services/ravalement-de-facade/` | `/services/facade` |
| `/services/nettoyage-de-facade/` | `/services/facade` |
| `/services/hydrofuge-facade/` | `/services/facade` |
| `/services/peinture-interieur/` | `/services` |
| `/services/peinture-sur-ferronnerie/` | `/services` |
| `/services/peinture-boiserie/` | `/services` |
| `/services/peinture/` | `/services` |
| `/demande-de-devis/` | `/demande-de-devis` |

### Pages locales historiques

- Toute ancienne page locale redirige vers la page du service correspondant, jamais vers une page ville générique ni systématiquement vers l’accueil.
- Les anciennes pages « réparation fuite » redirigent vers `/urgence-fuite-toiture`.
- Les variantes fautives, accents, codes postaux et slash final sont normalisés en une seule étape autant que possible.
- Les doublons Saint-Alexandre et liens erronés sont consolidés.

Le fichier exécutable de redirections ne sera généré qu’après récupération exhaustive du sitemap et choix de l’hébergement.

## Points non vérifiés

- Exhaustivité des sources à rediriger.
- Compatibilité entre le choix d’hébergement et la stratégie de formulaires.
- Autorisation d’employer la marque Velux dans les contenus et métadonnées.

