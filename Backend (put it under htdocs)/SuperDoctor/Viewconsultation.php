<?php
// Allow frontend requests and return JSON
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Content-Type: application/json; charset=UTF-8");

// Include database connection
require_once __DIR__ . '/../config/dbconn.php';

// Get consultation ID from query string
$consultation_id = $_GET['id'] ?? null;

if (!$consultation_id) {
    http_response_code(400);
    echo json_encode(['error' => 'Consultation ID is required']);
    exit;
}

try {
    $connection = Database::get();

    // Fetch consultation + patient info, including patient_id
    $stmt = $connection->prepare(
        "SELECT c.consultation_id AS id,
                c.patient_id,
                CONCAT(p.name,' ',p.last_name) AS name,
                c.consultation_date AS date,
                c.consultation_diagnosis AS diagnosis,
                c.consultation_prescription AS prescription,
                c.consultation_notes AS notes
         FROM consultation c
         JOIN patient p ON c.patient_id = p.id
         WHERE c.consultation_id = :id
         LIMIT 1"
    );
    $stmt->execute([':id' => $consultation_id]);
    $consultation = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$consultation) {
        http_response_code(404);
        echo json_encode(['error' => 'Consultation not found']);
        exit;
    }

    // Return full consultation data with patient_id
    echo json_encode($consultation);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
}
