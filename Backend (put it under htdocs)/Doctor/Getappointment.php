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
    $patient_id = $_GET['patient_id'] ?? null;

    // Base query joining appointment and patient
    $sql = "SELECT a.*, p.name AS first_name, p.last_name 
        FROM appointment a 
        JOIN patient p ON a.patient_id = p.id";

    if ($patient_id) {
        $sql .= " WHERE a.patient_id = :pid";
    }

    // Sort by ID descending so newest appears first
    $sql .= " ORDER BY a.appointment_id DESC";

    $stmt = $db->prepare($sql);

    if ($patient_id) {
        $stmt->bindParam(':pid', $patient_id);
    }

    $stmt->execute();
    $data = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(["success" => true, "data" => $data]);

} catch (Exception $e) {
    echo json_encode(["success" => false, "error" => $e->getMessage()]);
}
?>