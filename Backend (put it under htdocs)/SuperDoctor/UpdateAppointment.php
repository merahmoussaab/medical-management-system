<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit;

session_start();
require_once __DIR__ . '/../config/dbconn.php';

$input = json_decode(file_get_contents("php://input"), true);

if (!$input || !isset($input['id'])) {
    echo json_encode(["success" => false, "error" => "Invalid data"]);
    exit;
}

try {
    $db = Database::get();
    $stmt = $db->prepare("
        UPDATE appointment 
        SET appointment_date = ?, 
            appointment_time = ?, 
            appointment_status = ?, 
            appointment_reason = ? 
        WHERE appointment_id = ?
    ");
    
    $stmt->execute([
        $input['date'],
        $input['time'],
        $input['status'],
        $input['notes'], // Your 'notes' field maps to 'appointment_reason'
        $input['id']
    ]);

    echo json_encode(["success" => true]);
} catch (Exception $e) {
    echo json_encode(["success" => false, "error" => $e->getMessage()]);
}