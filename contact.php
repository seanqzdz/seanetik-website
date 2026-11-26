<?php
/* Formulaire « Organiser une démo » de seanetik.com (réécrit le 2026-11-25).
   - Expéditeur : noreply@seanetik.com. Le domaine seanetik.com autorise ce serveur à envoyer (SPF : +a +mx, Namecheap).
     L'ancien expéditeur, noreply@seanetik.ca, était un domaine qui n'existe pas : les courriels risquaient d'être refusés.
   - Répondre au courriel reçu répond directement à la personne (Reply-To).
   - Champ piège « site_web » : invisible pour les gens, rempli par les robots. S'il est rempli, on ne fait rien.
   - Obligatoires : nom et courriel. Le reste est facultatif. */

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store');

function repondre($ok, $message = '') {
    echo json_encode($ok ? ['success' => true] : ['success' => false, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

// Coupe à la longueur maximale sans casser un caractère accentué (mbstring est presque toujours installé ; sinon, coupe simple).
function couper($v, $max) {
    return function_exists('mb_substr') ? mb_substr($v, 0, $max, 'UTF-8') : substr($v, 0, $max);
}

// Texte sur une ligne : retire les caractères de contrôle (dont les retours de ligne) et coupe à la longueur maximale.
// Le filtre travaille octet par octet : les octets de contrôle n'apparaissent jamais au milieu d'une lettre accentuée en UTF-8.
function ligne($cle, $max) {
    $v = trim((string)($_POST[$cle] ?? ''));
    $v = (string)preg_replace('/[\x00-\x1F\x7F]+/', ' ', $v);
    return trim(couper($v, $max));
}

// Texte sur plusieurs lignes (le message) : garde les retours de ligne, retire les autres caractères de contrôle.
function paragraphe($cle, $max) {
    $v = trim((string)($_POST[$cle] ?? ''));
    $v = str_replace(["\r\n", "\r"], "\n", $v);
    $v = (string)preg_replace('/[\x00-\x09\x0B-\x1F\x7F]+/', ' ', $v);
    return trim(couper($v, $max));
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    repondre(false, 'Méthode non autorisée.');
}

// Robot : on fait comme si tout allait bien, sans rien envoyer.
if (trim((string)($_POST['site_web'] ?? '')) !== '') {
    repondre(true);
}

$nom        = ligne('nom', 120);
$entreprise = ligne('entreprise', 160);
$email      = ligne('email', 254);
$navire     = ligne('navire', 160);
$port       = ligne('port', 120);
$message    = paragraphe('message', 5000);

if ($nom === '' || $email === '') {
    repondre(false, 'Indiquez votre nom et votre courriel.');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    repondre(false, 'Cette adresse courriel ne semble pas valide.');
}

$destinataires = 'jeremie.levesque@seanetik.com, maxime.leblanc@seanetik.com, info@seanetik.com';
$expediteur    = 'noreply@seanetik.com';

$sujet = 'Demande de démo — ' . $nom . ($entreprise !== '' ? ' (' . $entreprise . ')' : '');
$sujet = '=?UTF-8?B?' . base64_encode($sujet) . '?=';

$vide  = '—';
$corps  = "Nouvelle demande reçue par le formulaire « Organiser une démo » de seanetik.com.\n";
$corps .= "Pour répondre, répondez simplement à ce courriel.\n\n";
$corps .= 'Nom        : ' . $nom . "\n";
$corps .= 'Entreprise : ' . ($entreprise !== '' ? $entreprise : $vide) . "\n";
$corps .= 'Courriel   : ' . $email . "\n";
$corps .= 'Navire     : ' . ($navire !== '' ? $navire : $vide) . "\n";
$corps .= 'Port       : ' . ($port !== '' ? $port : $vide) . "\n\n";
$corps .= "Message :\n" . ($message !== '' ? $message : $vide) . "\n";

$entetes  = 'From: =?UTF-8?B?' . base64_encode('Site web Seanetik') . '?= <' . $expediteur . ">\r\n";
$entetes .= 'Reply-To: ' . $email . "\r\n";
$entetes .= "MIME-Version: 1.0\r\n";
$entetes .= "Content-Type: text/plain; charset=UTF-8\r\n";
$entetes .= "Content-Transfer-Encoding: 8bit\r\n";

// -f : adresse de retour de l'enveloppe, sur le même domaine que l'expéditeur (meilleure livraison).
$envoye = mail($destinataires, $sujet, $corps, $entetes, '-f' . $expediteur);

if ($envoye) {
    repondre(true);
}
repondre(false, "L'envoi n'a pas fonctionné.");
