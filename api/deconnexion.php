<?php
session_start();

// Vider et detruire la session
session_unset();
session_destroy();

header("Content-Type: application/json; charset=utf-8");
echo json_encode(["succes" => true]);
?>