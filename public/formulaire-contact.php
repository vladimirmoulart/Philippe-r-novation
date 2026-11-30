<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function repondre(int $code, string $message): void
{
    http_response_code($code);
    echo json_encode(['message' => $message], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    repondre(405, 'Méthode non autorisée.');
}

if (trim((string) ($_POST['site'] ?? '')) !== '') {
    repondre(200, 'Votre message a bien été envoyé.');
}

$nom = trim((string) ($_POST['nom'] ?? ''));
$telephone = trim((string) ($_POST['telephone'] ?? ''));
$email = trim((string) ($_POST['email'] ?? ''));
$objet = trim((string) ($_POST['objet'] ?? ''));
$message = trim((string) ($_POST['message'] ?? ''));

if ($nom === '' || $telephone === '' || $email === '' || $objet === '' || $message === '') {
    repondre(422, 'Tous les champs obligatoires doivent être renseignés.');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    repondre(422, 'L’adresse e-mail indiquée n’est pas valide.');
}

$longueur = static function (string $valeur): int {
    return function_exists('mb_strlen') ? mb_strlen($valeur) : strlen($valeur);
};

if ($longueur($nom) > 100 || $longueur($telephone) > 30 || $longueur($email) > 190 || $longueur($objet) > 150 || $longueur($message) > 5000) {
    repondre(422, 'Un ou plusieurs champs dépassent la longueur autorisée.');
}

$nettoyerEntete = static fn (string $valeur): string => str_replace(["\r", "\n"], ' ', $valeur);
$nom = $nettoyerEntete($nom);
$telephone = $nettoyerEntete($telephone);
$email = $nettoyerEntete($email);
$objet = $nettoyerEntete($objet);

$destinataire = 'contact@philipperenovation.fr';
$sujet = 'Contact site — ' . $objet;
$contenu = "Nouveau message depuis philipperenovation.fr\n\n"
    . "Nom : {$nom}\n"
    . "Téléphone : {$telephone}\n"
    . "E-mail : {$email}\n"
    . "Objet : {$objet}\n\n"
    . "Message :\n{$message}\n";
$entetes = [
    'From: Site Philippe Rénovation <no-reply@philipperenovation.fr>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . PHP_VERSION,
];

if (!function_exists('mail')) {
    repondre(500, 'La fonction d’envoi d’e-mails n’est pas activée sur cet hébergement.');
}

if (!mail($destinataire, $sujet, $contenu, implode("\r\n", $entetes))) {
    repondre(500, 'L’envoi est momentanément indisponible. Contactez-nous par téléphone ou réessayez plus tard.');
}

repondre(200, 'Votre message a bien été envoyé. Nous vous répondrons dès que possible.');
