<?php
header("Access-Control-Allow-Origin: http://localhost:5173"); 
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header('Content-Type: application/json');

// Important : Gérer la requête de pré-vérification OPTIONS
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}

require_once '../../config/dbconn.php';
$data = json_decode(file_get_contents("php://input"), true);

if (!$data['patient_id'] || !isset($data['criteria'])) {
    echo json_encode(["success" => false, "error" => "Données manquantes"]);
    exit();
}

try {
    $db = Database::get();

    $stmt = $db->prepare("INSERT INTO feedback (patient_id, equipment, reception, punctuality, hygiene, competence, disponibility, place) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    
    $stmt->execute([
        $data['patient_id'],
        $data['criteria']['equipment'],
        $data['criteria']['reception'],
        $data['criteria']['punctuality'],
        $data['criteria']['hygiene'],
        $data['criteria']['competence'],
        $data['criteria']['disponibility'],
        $data['criteria']['place']
    ]);

    echo json_encode(["success" => true, "message" => "Critères enregistrés"]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "error" => $e->getMessage()]);
}
?>