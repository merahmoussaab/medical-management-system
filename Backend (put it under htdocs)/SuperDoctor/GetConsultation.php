<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

session_start();
require_once __DIR__ . '/../config/dbconn.php';

try {
    $db = Database::get();
    $id = $_GET['id'] ?? null;

    if (!$id) {
        throw new Exception("Consultation ID is required");
    }

    // Matching your 'consultation' and 'users' table structure
    $sql = "SELECT c.*, u.email AS patient_name 
            FROM consultation c 
            LEFT JOIN users u ON c.patient_id = u.id 
            WHERE c.consultation_id = :id";

    $stmt = $db->prepare($sql);
    $stmt->bindParam(':id', $id);
    $stmt->execute();
    
    $data = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($data) {
        echo json_encode(["success" => true, "consultation" => $data]);
    } else {
        echo json_encode(["success" => false, "error" => "Consultation not found"]);
    }

} catch (Exception $e) {
    echo json_encode(["success" => false, "error" => $e->getMessage()]);
}
?>