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

// Reserve a l'administrateur
if (!isset($_SESSION["role"]) || $_SESSION["role"] !== "admin") {
    repondre(false, "Acces reserve a l'administrateur.");
}

// Recuperer les donnees
$id_categorie = (int) ($_POST["id_categorie"] ?? 0);
$titre = trim($_POST["titre"] ?? "");
$description = trim($_POST["description"] ?? "");
$lieu = trim($_POST["lieu"] ?? "");
$ville = trim($_POST["ville"] ?? "");
$date_evenement = $_POST["date_evenement"] ?? "";
$prix = $_POST["prix"] ?? "";
$places = (int) ($_POST["places"] ?? 0);

// Verifications
if ($titre === "" || $lieu === "" || $ville === "") {
    repondre(false, "Le titre, le lieu et la ville sont obligatoires.");
}

$verif = $pdo->prepare("SELECT id FROM categories WHERE id = ?");
$verif->execute([$id_categorie]);
if (!$verif->fetch()) {
    repondre(false, "Categorie invalide.");
}

$horodatage = strtotime($date_evenement);
if ($horodatage === false) {
    repondre(false, "Date invalide.");
}

if (!is_numeric($prix) || $prix < 0) {
    repondre(false, "Prix invalide.");
}

if ($places < 1) {
    repondre(false, "Le nombre de places doit etre au moins 1.");
}

// Enregistrer
$date_sql = date("Y-m-d H:i:s", $horodatage);

$insertion = $pdo->prepare(
    "INSERT INTO evenements
     (id_categorie, titre, description, lieu, ville, date_evenement, prix, places_total, places_disponibles)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
);
$insertion->execute([
    $id_categorie, $titre, $description, $lieu, $ville,
    $date_sql, $prix, $places, $places
]);

repondre(true, "Evenement ajoute avec succes.");
?>