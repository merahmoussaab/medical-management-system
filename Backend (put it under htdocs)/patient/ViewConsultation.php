<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Credentials: true");


if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once '../config/dbconn.php';
$consultation_id = $_GET['consultation_id'] ?? null;

try {
    $db = Database::get();
    // Jointure conforme à votre SQL : doctor.fullname et patient.name
    $stmt = $db->prepare("
        SELECT c.*, d.fullname as doctor_name, p.name as patient_name
        FROM consultation c
        JOIN doctor d ON c.doctor_id = d.id
        JOIN patient p ON c.patient_id = p.id
        WHERE c.consultation_id = ?
    ");
    $stmt->execute([$consultation_id]);
    $res = $stmt->fetch(PDO::FETCH_ASSOC);

    echo json_encode(['success' => !!$res, 'consultation' => $res]);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}