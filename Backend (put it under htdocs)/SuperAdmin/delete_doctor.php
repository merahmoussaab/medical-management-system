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

    $stmtCheck = $db->prepare("SELECT id FROM doctor WHERE id = ?");
    $stmtCheck->execute([$id]);
    if (!$stmtCheck->fetch()) {
        $db->rollBack();
        echo json_encode(['success' => false, 'error' => 'Doctor not found']);
        exit();
    }   

    $stmtApp = $db->prepare("DELETE FROM appointment WHERE doctor_id = ?");
    $stmtApp->execute([$id]);

    $stmtCab = $db->prepare("UPDATE cabinet SET super_doctor_id = NULL WHERE super_doctor_id = ?");
    $stmtCab->execute([$id]);

    $stmtSD = $db->prepare("DELETE FROM super_doctor WHERE id = ?");
    $stmtSD->execute([$id]);

    $stmtD = $db->prepare("DELETE FROM doctor WHERE id = ?");
    $stmtD->execute([$id]);

    $stmtU = $db->prepare("DELETE FROM users WHERE id = ?");
    $stmtU->execute([$id]);

    $db->commit();
    echo json_encode(['success' => true, 'message' => 'Doctor and all linked records deleted successfully']);

} catch (Exception $e) {
    $db->rollBack();
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Force delete failed: ' . $e->getMessage()]);
}
?>