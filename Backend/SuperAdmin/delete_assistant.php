<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/dbconn.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

// Access the database instance
$db = Database::get(); 

$data = json_decode(file_get_contents('php://input'), true);
$id = isset($data['id']) ? (int)$data['id'] : null;

if (!$id) {
    echo json_encode(['success' => false, 'error' => 'Missing assistant ID']);
    exit;
}

try {
    $db->beginTransaction();

    // In your schema, assistant has FOREIGN KEY (id) REFERENCES users(id) ON DELETE CASCADE
    // Deleting the user automatically cleans up assistant and assistant_doctor tables.
    $stmtDel = $db->prepare("DELETE FROM users WHERE id = ?");
    $stmtDel->execute([$id]);

    if ($stmtDel->rowCount() === 0) {
        throw new Exception("Assistant not found or already deleted.");
    }

    $db->commit();
    echo json_encode(['success' => true]);

} catch (Exception $e) {
    if ($db->inTransaction()) {
        $db->rollBack();
    }
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}