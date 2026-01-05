<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);


header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Credentials: true");
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(); 
}

require_once '../config/dbconn.php';

try {
    $db = Database::get();
    
    $stmt = $db->prepare("SELECT user_id, nom, prenom, email FROM users WHERE role = 'assistant'");
    $stmt->execute();
    $assistants = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($assistants);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["error" => "Erreur de base de données : " . $e->getMessage()]);
}
?>