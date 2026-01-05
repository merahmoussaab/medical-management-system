<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once '../config/dbconn.php';

$cabinet_id = $_GET['cabinet_id'] ?? null;

if (!$cabinet_id) {
    echo json_encode([
        'success' => false,
        'doctors' => []
    ]);
    exit;
}

try {
    $db = Database::get();
    $stmt = $db->prepare("
        SELECT id AS doctor_id, fullname AS name, specialty
        FROM doctor
        WHERE cabinet_id = ?
    ");
    $stmt->execute([$cabinet_id]);

    echo json_encode([
        'success' => true,
        'doctors' => $stmt->fetchAll(PDO::FETCH_ASSOC)
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'doctors' => [],
        'error' => $e->getMessage()
    ]);
}
