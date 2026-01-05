<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/dbconn.php';

header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit();
}

$data = json_decode(file_get_contents('php://input'), true);
if (!$data) {
    echo json_encode(['success' => false, 'error' => 'Invalid JSON']);
    exit();
}

try {
    $db = Database::get(); // Retrieve DB connection
    $db->beginTransaction();

    // 1. Fetch current user data (including password hash)
    $stmt = $db->query("SELECT u.id, u.password FROM users u JOIN super_admin s ON u.id = s.id LIMIT 1");
    $admin = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$admin) {
        throw new Exception("Super admin account not found.");
    }

    // 2. Verify Current Password
    if (!password_verify($data['password'], $admin['password'])) {
        echo json_encode(['success' => false, 'error' => 'Incorrect current password.']);
        exit();
    }

    $id = (int)$admin['id'];

    // 3. Update super_admin table
    $stmtUpd = $db->prepare("UPDATE super_admin SET fullname = ?, pn = ? WHERE id = ?");
    $stmtUpd->execute([
        $data['name'] ?? '',
        $data['phone'] ?? '',
        $id
    ]);

    // 4. Update users email
    if (!empty($data['email'])) {
        $stmtUpdU = $db->prepare("UPDATE users SET email = ? WHERE id = ?");
        $stmtUpdU->execute([$data['email'], $id]);
    }

    // 5. Update password if a new one is provided
    if (!empty($data['newPassword'])) {
        $newHash = password_hash($data['newPassword'], PASSWORD_DEFAULT);
        $stmtPass = $db->prepare("UPDATE users SET password = ? WHERE id = ?");
        $stmtPass->execute([$newHash, $id]);
    }

    $db->commit();
    echo json_encode(['success' => true]);

} catch (Exception $e) {
    if ($db->inTransaction()) $db->rollBack();
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}