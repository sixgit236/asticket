<?php
require_once __DIR__ . "/../config.php";

header("Content-Type: application/json; charset=utf-8");

// Fonction qui envoie la reponse JSON et arrete le script
function repondre($succes, $message) {
    echo json_encode(["succes" => $succes, "message" => $message]);
    exit;
}

// Accepter uniquement les requetes POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    repondre(false, "Methode non autorisee.");
}

// Recuperer les donnees envoyees par le formulaire
$nom = trim($_POST["nom"] ?? "");
$email = trim($_POST["email"] ?? "");
$mot_de_passe = $_POST["mot_de_passe"] ?? "";
$confirmation = $_POST["confirmation"] ?? "";

// Verifications cote serveur
if (strlen($nom) < 2) {
    repondre(false, "Le nom est trop court.");
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    repondre(false, "Adresse email invalide.");
}
if (strlen($mot_de_passe) < 6) {
    repondre(false, "Le mot de passe doit contenir au moins 6 caracteres.");
}
if ($mot_de_passe !== $confirmation) {
    repondre(false, "Les mots de passe ne sont pas identiques.");
}

// Verifier que l'email n'existe pas deja
$verification = $pdo->prepare("SELECT id FROM utilisateurs WHERE email = ?");
$verification->execute([$email]);
if ($verification->fetch()) {
    repondre(false, "Cet email est deja utilise.");
}

// Chiffrer le mot de passe
$mot_de_passe_chiffre = password_hash($mot_de_passe, PASSWORD_DEFAULT);

// Enregistrer l'utilisateur
$insertion = $pdo->prepare(
    "INSERT INTO utilisateurs (nom, email, mot_de_passe) VALUES (?, ?, ?)"
);
$insertion->execute([$nom, $email, $mot_de_passe_chiffre]);

repondre(true, "Inscription reussie. Vous pouvez maintenant vous connecter.");
?>