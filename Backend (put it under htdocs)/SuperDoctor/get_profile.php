<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit;

session_start();
require_once __DIR__ . '/../config/dbconn.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(["success" => false, "error" => "Unauthorized"]);
    exit;
}

$doctorId = $_SESSION['user_id'];

try {
    $db = Database::get();
    // Joins users for email and doctor for profile details
    $stmt = $db->prepare("
        SELECT u.email, d.fullname as name, d.pn as phone, d.hospital 
        FROM users u 
        JOIN doctor d ON u.id = d.id 
        WHERE u.id = ?
    ");
    $stmt->execute([$doctorId]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user) {
        echo json_encode(["success" => true, "superdoctor" => $user]);
    } else {
        echo json_encode(["success" => false, "error" => "User not found"]);
    }
} catch (Exception $e) {
    echo json_encode(["success" => false, "error" => $e->getMessage()]);
}
?>