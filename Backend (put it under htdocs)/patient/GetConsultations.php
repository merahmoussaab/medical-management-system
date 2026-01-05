<?php
// session_start(); // REMOVED FOR TESTING

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit();
}

require_once '../../config/dbconn.php';

// HARDCODED ID FOR TESTING
// Use an ID that you know has NO consultations to test the "No consultations" message
$patient_id = 1; 

try {
    $db = Database::get();
    
    // SQL remains consistent with your doctor table schema
    $stmt = $db->prepare("
        SELECT 
            c.consultation_id, 
            c.date, 
            c.diagnosis, 
            d.fullname as doctor_name 
        FROM consultations c
        JOIN doctor d ON c.doctor_id = d.id
        WHERE c.patient_id = ?
        ORDER BY c.date DESC
    ");
    
    $stmt->execute([$patient_id]);
    $consultations = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // If fetchAll returns an empty array, success is still true but consultations is []
    echo json_encode([
        'success' => true, 
        'consultations' => $consultations
    ]);

} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
?>