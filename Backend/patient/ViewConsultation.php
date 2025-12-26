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

$consultation_id = $_GET['consultation_id'] ?? null;

if (!$consultation_id) {
    echo json_encode(['success' => false, 'error' => 'Consultation ID is required']);
    exit;
}

try {
    $db = Database::get();

    $stmt = $db->prepare("
        SELECT c.*, d.name as doctor_name, p.name as patient_name
        FROM consultations c
        JOIN users d ON c.doctor_id = d.user_id
        JOIN users p ON c.patient_id = p.user_id
        WHERE c.consultation_id = ?
    ");
    $stmt->execute([$consultation_id]);
    $consultation = $stmt->fetch();

    if ($consultation) {
        echo json_encode(['success' => true, 'consultation' => $consultation]);
    } else {
        echo json_encode(['success' => false, 'error' => 'Consultation not found']);
    }

} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => 'Database error: ' . $e->getMessage()]);
}
?>
