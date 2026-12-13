<?php
// Informations de connexion a la base de donnees
$hote = "localhost";
$nom_base = "as_ticket";
$utilisateur = "root";
$mot_de_passe = "";

try {
    $pdo = new PDO(
        "mysql:host=$hote;dbname=$nom_base;charset=utf8mb4",
        $utilisateur,
        $mot_de_passe
    );
    // Afficher les erreurs SQL sous forme d'exceptions
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    // Recuperer les resultats sous forme de tableau associatif
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    die("Erreur de connexion : " . $e->getMessage());
}
?>