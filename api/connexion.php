<?php
session_start();
require_once __DIR__ . "/../config.php";

header("Content-Type: application/json; charset=utf-8");

function repondre($succes, $message) {
    echo json_encode(["succes" => $succes, "message" => $message]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    repondre(false, "Methode non autorisee.");
}

$email = trim($_POST["email"] ?? "");
$mot_de_passe = $_POST["mot_de_passe"] ?? "";

if ($email === "" || $mot_de_passe === "") {
    repondre(false, "Veuillez remplir tous les champs.");
}

// Chercher l'utilisateur par son email
$requete = $pdo->prepare("SELECT id, nom, mot_de_passe, role FROM utilisateurs WHERE email = ?");
$requete->execute([$email]);
$utilisateur = $requete->fetch();

// Verifier l'existence de l'utilisateur et le mot de passe
if (!$utilisateur || !password_verify($mot_de_passe, $utilisateur["mot_de_passe"])) {
    repondre(false, "Email ou mot de passe incorrect.");
}

// Creer la session
session_regenerate_id(true);
$_SESSION["id_utilisateur"] = $utilisateur["id"];
$_SESSION["nom"] = $utilisateur["nom"];
$_SESSION["role"] = $utilisateur["role"];

repondre(true, "Connexion reussie.");
?>