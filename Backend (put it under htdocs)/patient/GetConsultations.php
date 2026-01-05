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
// On récupère l'ID dynamiquement (soit par session, soit par paramètre)
session_start();
$patient_id = $_SESSION['user_id'] ?? $_GET['patient_id'] ?? 1;

try {
    $db = Database::get();
    $stmt = $db->prepare("
        SELECT c.consultation_id, c.date, c.diagnosis, d.fullname as doctor_name 
        FROM consultation c
        JOIN doctor d ON c.doctor_id = d.id
        WHERE c.patient_id = ?
        ORDER BY c.date DESC
    ");
    $stmt->execute([$patient_id]);
    echo json_encode(['success' => true, 'consultations' => $stmt->fetchAll(PDO::FETCH_ASSOC)]);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}