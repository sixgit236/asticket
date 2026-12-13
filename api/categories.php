<?php
require_once __DIR__ . "/../config.php";

// Indiquer au navigateur que la reponse est du JSON
header("Content-Type: application/json; charset=utf-8");

// Lire toutes les categories dans la base de donnees
$categories = $pdo->query("SELECT id, nom FROM categories")->fetchAll();

// Convertir le tableau PHP en JSON et l'afficher
echo json_encode($categories);
?>