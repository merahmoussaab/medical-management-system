<?php

$allowedOrigin = "http://localhost:5173";
header("Access-Control-Allow-Origin: $allowedOrigin");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../config/dbconn.php';
$db = Database::get(); 

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit();
}

$data = json_decode(file_get_contents('php://input'), true);
$id = isset($data['id']) ? (int)$data['id'] : null;

if (!$id) {
    echo json_encode(['success' => false, 'error' => 'Missing doctor ID']);
    exit();
}

try {
    $db->beginTransaction();

    // Check if doctor exists
    $stmtCheck = $db->prepare("SELECT fullname FROM doctor WHERE id = ?");
    $stmtCheck->execute([$id]);
    $doctorExists = $stmtCheck->fetch();

    if (!$doctorExists) {
        $db->rollBack();
        echo json_encode(['success' => false, 'error' => 'Doctor not found']);
        exit();
    }

    // Check if doctor has appointments
    $stmtChk = $db->prepare("SELECT COUNT(*) as count FROM appointment WHERE doctor_id = ?");
    $stmtChk->execute([$id]);
    $appointmentCount = (int)$stmtChk->fetch()['count'];

    if ($appointmentCount > 0) {
        $db->rollBack();
        echo json_encode([
            'success' => false,
            'error' => "Cannot delete doctor. They have $appointmentCount active appointments. Please reassign or delete them first."
        ]);
        exit();
    }

    // Delete from super_doctor table first (if exists)
    $stmtSD = $db->prepare("DELETE FROM super_doctor WHERE id = ?");
    $stmtSD->execute([$id]);

    // Delete from doctor table
    $stmtD = $db->prepare("DELETE FROM doctor WHERE id = ?");
    $stmtD->execute([$id]);

    // Delete from users table last
    $stmtU = $db->prepare("DELETE FROM users WHERE id = ?");
    $stmtU->execute([$id]);

    $db->commit();
    echo json_encode(['success' => true, 'message' => 'Doctor deleted successfully']);

} catch (Exception $e) {
    $db->rollBack();
    http_response_code(500);
    
    
    if (strpos($e->getMessage(), '1451') !== false || strpos($e->getMessage(), 'foreign key constraint') !== false) {
        echo json_encode([
            'success' => false,
            'error' => 'Cannot delete doctor. They are linked to other records (appointments, assistants, etc.). Please remove those links first.'
        ]);
    } else {
      
        echo json_encode(['success' => false, 'error' => 'Database error: ' . $e->getMessage()]);
    }
}
?>