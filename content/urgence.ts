export const situationsUrgence = [
  {
    titre: "Eau qui pénètre dans le logement",
    texte: "Gouttes, ruissellement, plafond humide ou traces qui progressent après un épisode pluvieux.",
  },
  {
    titre: "Tuiles déplacées ou cassées",
    texte: "Un vent fort, un choc ou le vieillissement peuvent laisser une partie de la couverture exposée.",
  },
  {
    titre: "Désordre autour d’un point sensible",
    texte: "Cheminée, fenêtre de toit, rive, faîtage ou raccord de zinguerie peuvent être à l’origine d’une infiltration.",
  },
  {
    titre: "Évacuation d’eau perturbée",
    texte: "Une gouttière obstruée, endommagée ou débordante peut diriger l’eau vers la façade ou sous la couverture.",
  },
] as const;

export const gestesUrgence = [
  "Éloignez les objets et protégez le sol si vous pouvez le faire sans vous exposer.",
  "Placez un récipient sous l’écoulement et surveillez l’évolution des traces visibles.",
  "Coupez l’électricité de la zone concernée si l’eau se trouve près d’un équipement électrique et si la manœuvre peut être réalisée sans danger.",
  "Ne montez pas sur le toit, surtout sous la pluie, par vent fort ou lorsque les matériaux sont humides.",
  "Prenez quelques photographies depuis un endroit sûr pour faciliter le premier échange.",
] as const;

export const etapesUrgence = [
  {
    titre: "Décrire la situation",
    texte: "Indiquez où l’eau apparaît, depuis quand, les conditions météo et les éléments visibles depuis un endroit sûr.",
  },
  {
    titre: "Rechercher l’origine",
    texte: "L’emplacement d’une trace intérieure ne correspond pas toujours au point d’entrée de l’eau. La couverture et ses raccords doivent être examinés.",
  },
  {
    titre: "Sécuriser ou réparer",
    texte: "Selon les constatations et les conditions d’accès, une protection provisoire ou une réparation ciblée peut être envisagée.",
  },
  {
    titre: "Prévoir la suite",
    texte: "Si le désordre demande des travaux plus importants, les opérations nécessaires sont précisées avant leur réalisation.",
  },
] as const;

export const faqUrgence = [
  {
    question: "Intervenez-vous le dimanche ?",
    reponse: "Le dimanche est réservé aux urgences. La disponibilité, les conditions d’accès et les modalités de l’intervention sont précisées lors de l’appel.",
  },
  {
    question: "Peut-on réparer une toiture pendant la pluie ?",
    reponse: "La sécurité passe en premier. La pluie, le vent, la pente et l’état du support peuvent empêcher une intervention immédiate sur la couverture. Une solution provisoire n’est envisagée que si les conditions le permettent.",
  },
  {
    question: "Un traitement hydrofuge peut-il arrêter une fuite ?",
    reponse: "Non. Un hydrofuge ne remplace pas la réparation d’une tuile cassée, d’un raccord défectueux ou d’un défaut d’étanchéité. L’origine de l’infiltration doit d’abord être identifiée.",
  },
  {
    question: "Que préparer avant d’appeler ?",
    reponse: "Notez l’endroit où l’eau apparaît, le moment où le problème a commencé et les travaux récents éventuels. Des photos prises depuis un lieu sûr peuvent aider à comprendre la situation.",
  },
  {
    question: "Dois-je prévenir mon assurance habitation ?",
    reponse: "Vous pouvez contacter votre assureur pour connaître les démarches prévues par votre contrat. Conservez les photographies, échanges, devis et factures liés au sinistre.",
  },
] as const;
