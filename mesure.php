<?php
/* Compteur de clics du site (2026-11-25) : combien de gens cliquent sur « Organiser une démo », et d'où.
   - Aucune donnée personnelle, aucun témoin (cookie) : on note seulement la date, l'événement et la page.
     Pas besoin de bandeau de consentement (Loi 25).
   - Les clics s'ajoutent au fichier ~/seanetik-mesures/clics.csv, à côté de public_html (pas visible sur le Web).
     Pour le lire : cPanel → Gestionnaire de fichiers → dossier seanetik-mesures → clics.csv (s'ouvre dans Excel).
   - Envoyé par assets/mesure.js. Ajouter un événement : le mettre dans $evenements ci-dessous ET dans un attribut
     data-mesure="…" de la page. */

header('Cache-Control: no-store');

$evenements = [
    'demo-menu',            // bouton « Organiser une démo » du menu (toutes les pages)
    'demo-menu-telephone',  // lien « Organiser une démo » du menu sur téléphone
    'demo-accueil',         // bouton « Organiser une démo sur mon navire » de l'accueil
    'demo-economies',       // bouton sous « Retour sur investissement » (section Solution)
    'demande-envoyee',      // formulaire de démo envoyé avec succès
];
$pages = ['index.html', 'actualites.html', 'commanditaires.html'];

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    exit;
}

$evenement = (string)($_POST['e'] ?? '');
$page      = (string)($_POST['p'] ?? '');
if (!in_array($evenement, $evenements, true)) {
    http_response_code(204);
    exit;
}
if (!in_array($page, $pages, true)) {
    $page = 'autre';
}

$dossier = dirname(__DIR__) . '/seanetik-mesures';
$fichier = $dossier . '/clics.csv';
if (!is_dir($dossier)) {
    @mkdir($dossier, 0700, true);
}
// Garde-fou : on arrête d'écrire au-delà de 5 Mo (environ 100 000 clics).
if (is_dir($dossier) && (!file_exists($fichier) || filesize($fichier) < 5000000)) {
    date_default_timezone_set('America/Toronto');
    $entete = file_exists($fichier) ? '' : "date;heure;evenement;page\n";
    @file_put_contents($fichier, $entete . date('Y-m-d;H:i') . ';' . $evenement . ';' . $page . "\n", FILE_APPEND | LOCK_EX);
}
http_response_code(204);
