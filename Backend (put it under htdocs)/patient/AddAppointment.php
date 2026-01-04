<?php
header("Access-Control-Allow-Origin: http://localhost:5173"); 
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

// Important : Gérer la requête de pré-vérification OPTIONS
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}


require_once '../../config/dbconn.php';

$data = json_decode(file_get_contents("php://input"), true);

$patient_id = $data['patient_id'] ?? null;
$doctor_id = $data['doctor_id'] ?? null;
$cabinet_id = $data['cabinet_id'] ?? null;
$date = $data['date'] ?? null;
$time = $data['time'] ?? null;
$reason = $data['reason'] ?? '';

if (!$patient_id || !$doctor_id || !$cabinet_id || !$date || !$time) {
    echo json_encode(['success' => false, 'error' => 'Missing required fields']);
    exit;
}

try {
    $db = Database::get();

    $stmt = $db->prepare("INSERT INTO appointments (patient_id, doctor_id, cabinet_id, date, time, reason, status) VALUES (?, ?, ?, ?, ?, ?, 'Pending')");
    $stmt->execute([$patient_id, $doctor_id, $cabinet_id, $date, $time, $reason]);

    echo json_encode(['success' => true, 'message' => 'Appointment request sent successfully']);

} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => 'Database error: ' . $e->getMessage()]);
}
?>
