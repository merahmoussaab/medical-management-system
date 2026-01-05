<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit;

require_once '../config/dbconn.php';
$db = Database::get();

$data = json_decode(file_get_contents("php://input"), true);

$stmt = $db->prepare("
    INSERT INTO appointment (patient_id, cabinet_id, doctor_id, date, time, reason)
    VALUES (?, ?, ?, ?, ?, ?)
");

$stmt->execute([
    $data['patient_id'],
    $data['cabinet_id'],
    $data['doctor_id'],
    $data['date'],
    $data['time'],
    $data['reason']
]);

echo json_encode(['success' => true]);
