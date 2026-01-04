<?php
header('Content-Type: application/json');
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

require_once '../../config/dbconn.php';

$data = json_decode(file_get_contents("php://input"), true);

$patient_id = $data['patient_id'] ?? null;
$subject = $data['subject'] ?? '';
$message = $data['message'] ?? '';

if (!$patient_id || !$message) {
    echo json_encode(['success' => false, 'error' => 'Message is required']);
    exit;
}

try {
    $db = Database::get();

    $stmt = $db->prepare("INSERT INTO messages (sender_id, receiver_role, subject, body, created_at) VALUES (?, 'Assistant', ?, ?, NOW())");
    $stmt->execute([$patient_id, $subject, $message]);

    echo json_encode(['success' => true, 'message' => 'Message sent to assistant']);

} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => 'Database error: ' . $e->getMessage()]);
}
?>
