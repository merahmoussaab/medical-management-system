<?php
// 1. Configuration des Headers CORS (Résout l'erreur de la wildcard '*')
header("Access-Control-Allow-Origin: http://localhost:5173"); 
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header('Content-Type: application/json');

// Gérer la requête de pré-vérification du navigateur
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}

// 2. Inclusion de la base de données (Résout l'erreur 500 / Fatal Error)
// Utilisation du chemin absolu via DOCUMENT_ROOT
$dbPath = $_SERVER['DOCUMENT_ROOT'] . '/Backend/config/dbconn.php';

if (!file_exists($dbPath)) {
    echo json_encode(["error" => "Fichier de configuration introuvable à : " . $dbPath]);
    exit;
}

require_once $dbPath;

try {
    $db = Database::get(); // Assurez-vous que votre classe s'appelle bien Database
    
    // Exemple de requête pour récupérer les assistants
    $stmt = $db->prepare("SELECT user_id, nom, prenom, email FROM users WHERE role = 'assistant'");
    $stmt->execute();
    $assistants = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($assistants);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["error" => "Erreur de base de données : " . $e->getMessage()]);
}
?>