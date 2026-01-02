<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Credentials: true"); 
header("Content-Type: application/json; charset=UTF-8");

require_once __DIR__ . '/../config/dbconn.php';

$patient_id = isset($_GET['patient_id']) ? intval($_GET['patient_id']) : 0;

if ($patient_id <= 0) {
    echo json_encode(["error" => "Invalid Patient ID provided"]);
    exit;
}

try {
    $db = Database::get();

    $stmt = $db->prepare("
        SELECT 
            c.consultation_id AS id, 
            CONCAT(p.name, ' ', p.last_name) AS patient_name,
            c.consultation_date AS date,
            c.consultation_diagnosis AS diagnosis,
            c.consultation_prescription AS prescription,
            c.consultation_notes AS notes
        FROM consultation c
        INNER JOIN patient p ON p.id = c.patient_id
        WHERE c.patient_id = :patient_id
        ORDER BY c.consultation_date DESC
    ");

    $stmt->execute(['patient_id' => $patient_id]);
    $results = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($results ? $results : []);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => "Database Error: " . $e->getMessage()]);
}
