<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");

require_once __DIR__ . '/../config/dbconn.php';
session_start();

$doctorId = $_SESSION['user_id'] ?? 1;

try {
    $db = Database::get();
    $sql = "SELECT day, from_time, to_time FROM doctor_availability 
            WHERE doctor_id = ? AND works = 1 
            ORDER BY FIELD(day, 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday')";
    $stmt = $db->prepare($sql);
    $stmt->execute([$doctorId]);
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
} catch (Exception $e) {
    echo json_encode([]);
}
?>