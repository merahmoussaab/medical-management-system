<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");

session_start();
require_once __DIR__ . '/../config/dbconn.php';

$appId = $_GET['id'] ?? null;

if (!$appId) {
    echo json_encode(["success" => false, "error" => "No ID provided"]);
    exit;
}

try {
    $db = Database::get();
    $stmt = $db->prepare("
        SELECT a.*, p.name, p.last_name 
        FROM appointment a 
        JOIN patient p ON a.patient_id = p.id 
        WHERE a.appointment_id = ?
    ");
    $stmt->execute([$appId]);
    $data = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($data) {
        echo json_encode(["success" => true, "data" => $data]);
    } else {
        echo json_encode(["success" => false, "error" => "Not found"]);
    }
} catch (Exception $e) {
    echo json_encode(["success" => false, "error" => $e->getMessage()]);
}