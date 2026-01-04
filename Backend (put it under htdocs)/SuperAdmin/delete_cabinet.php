<?php
// ==========================
// CORS - Specific origin for credentials
// ==========================
$allowedOrigin = "http://localhost:5173";
header("Access-Control-Allow-Origin: $allowedOrigin");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once '../config/dbconn.php';
$db = Database::get(); // IMPORTANT: Add this line

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

// Get ID from request body
$data = json_decode(file_get_contents('php://input'), true);
$id = isset($data['id']) ? (int)$data['id'] : null;

if (!$id) {
    echo json_encode(['success' => false, 'error' => 'Missing ID']);
    exit;
}

try {
    $db->beginTransaction();

    // Check for linked appointments
    $stmtChk = $db->prepare("SELECT COUNT(*) FROM appointment WHERE cabinet_id = ?");
    $stmtChk->execute([$id]);
    $count = (int)$stmtChk->fetchColumn();

    if ($count > 0) {
        $db->rollBack();
        echo json_encode([
            'success' => false, 
            'error' => "Cannot delete cabinet. It has $count active appointments. Please delete or reassign them first."
        ]);
        exit;
    }

    // Delete cabinet (cascade should handle cabinet_day)
    $stmtDel = $db->prepare("DELETE FROM cabinet WHERE cabinet_id = ?");
    $stmtDel->execute([$id]);

    $db->commit();
    echo json_encode(['success' => true]);

} catch (Exception $e) {
    $db->rollBack();
    if (strpos($e->getMessage(), '1451') !== false) {
        echo json_encode([
            'success' => false, 
            'error' => 'Cannot delete cabinet. It is linked to other records (e.g. assistants).'
        ]);
    } else {
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }
}