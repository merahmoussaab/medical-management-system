<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/dbconn.php';

header("Content-Type: application/json");

try {
    $conn = Database::get();
    
    $sql = "SELECT d.id, d.fullname, d.pn as phone, u.email, c.cabinet_name as specialty, d.cabinet_id
            FROM doctor d 
            LEFT JOIN users u ON d.id = u.id
            LEFT JOIN cabinet c ON d.cabinet_id = c.cabinet_id";

    $stmt = $conn->prepare($sql);
    $stmt->execute();
    $doctors = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($doctors);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
?>
