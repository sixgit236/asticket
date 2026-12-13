<?php
require_once __DIR__ . "/../config.php";

header("Content-Type: application/json; charset=utf-8");

$requete = $pdo->query(
    "SELECT e.id, e.titre, e.lieu, e.ville, e.date_evenement, e.prix,
            e.places_total, e.places_disponibles, c.nom AS categorie
     FROM evenements e
     JOIN categories c ON e.id_categorie = c.id
     ORDER BY e.date_evenement ASC"
);

echo json_encode($requete->fetchAll());
?>