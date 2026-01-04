<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/dbconn.php';

header("Content-Type: application/json");

try {
    $conn = Database::get();
    $stmt = $conn->query("SELECT cabinet_id, cabinet_name, cabinet_location FROM cabinet ORDER BY cabinet_name ASC");
    $cabinets = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($cabinets);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
?>
