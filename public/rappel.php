<?php
// Formulaire « Rappelez-moi » : envoie le nom et le téléphone par e-mail à Jérôme.
// Fonctionne chez tout hébergeur avec PHP et la fonction mail().

$destinataire = 'jerome@happyhome.immo';
$expediteur   = 'site@happyhome.immo';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: /contact/#rappel', true, 303);
    exit;
}

// Piège à robots : ce champ est caché aux humains.
if (!empty($_POST['site'])) {
    header('Location: /merci/', true, 303);
    exit;
}

$nettoyer = function ($valeur, $max) {
    $valeur = trim((string) $valeur);
    $valeur = str_replace(["\r", "\n"], ' ', $valeur);
    return mb_substr($valeur, 0, $max);
};

$nom = $nettoyer($_POST['nom'] ?? '', 120);
$tel = $nettoyer($_POST['telephone'] ?? '', 40);

if ($nom === '' || !preg_match('/^[0-9 +().\/-]{6,40}$/', $tel)) {
    header('Location: /contact/#rappel', true, 303);
    exit;
}

$sujet = '=?UTF-8?B?' . base64_encode('Rappel demandé : ' . $nom) . '?=';
$corps = "Quelqu'un demande à être rappelé depuis le site.\n\n"
       . "Nom : $nom\n"
       . "Téléphone : $tel\n"
       . "Page : " . $nettoyer($_SERVER['HTTP_REFERER'] ?? '', 300) . "\n"
       . "Date : " . date('d/m/Y H:i') . "\n";

$entetes = "From: Site Happy Home <$expediteur>\r\n"
         . "Content-Type: text/plain; charset=UTF-8\r\n";

mail($destinataire, $sujet, $corps, $entetes);

header('Location: /merci/', true, 303);
exit;
