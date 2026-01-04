<?php
session_start(); // Enable session access

// 1. Headers - Must be specific for Credentials to work
header("Access-Control-Allow-Origin: http://localhost:5173"); 
header("Access-Control-Allow-Credentials: true"); 
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../config/dbconn.php';

try {
    $db = Database::get();
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

   
    $session_user_id = $_SESSION['user_id'] ?? null;

    if (!$session_user_id) {
        http_response_code(401);
        echo json_encode(['error' => 'Unauthorized: Please log in again.']);
        exit;
    }

  
    $stmtDoc = $db->prepare("SELECT id FROM doctor WHERE id = ?");
    $stmtDoc->execute([$session_user_id]);
    $doctor = $stmtDoc->fetch(PDO::FETCH_ASSOC);

    if (!$doctor) {
        http_response_code(403);
        echo json_encode(['error' => 'Access Denied: You are not a registered doctor.']);
        exit;
    }

    $doctor_id = $doctor['id'];

   
    $input = json_decode(file_get_contents("php://input"), true);

    $patient_id     = $input['patient_id'] ?? null;
    $date           = $input['consultation_date'] ?? '';
    $diagnosis      = trim($input['diagnosis'] ?? '');
    $prescription   = trim($input['prescription'] ?? '');
    $notes          = trim($input['notes'] ?? '');

   
    if (!$patient_id || !$date || !$diagnosis || !$prescription) {
        http_response_code(400);
        echo json_encode(['error' => 'Missing required fields']);
        exit;
    }

   
    $stmt = $db->prepare(
        "INSERT INTO consultation 
        (consultation_date, consultation_diagnosis, consultation_prescription, consultation_notes, patient_id, doctor_id) 
        VALUES 
        (:cdate, :diag, :presc, :notes, :pid, :did)"
    );

    $stmt->execute([
        ':cdate' => $date,
        ':diag' => $diagnosis,
        ':presc' => $prescription,
        ':notes' => $notes,
        ':pid' => $patient_id,
        ':did' => $doctor_id
    ]);

    echo json_encode([
        'success' => true,
        'message' => 'Consultation added successfully'
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database Error: ' . $e->getMessage()]);
}
?>