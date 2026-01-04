<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");

session_start();
require_once __DIR__ . '/../config/dbconn.php';

$doctorId = $_SESSION['user_id'] ?? 2; //

try {
    $db = Database::get();
    $query = "
        SELECT 
            d.id, 
            d.fullname as name, 
            u.email, 
            d.pn as phone, 
            d.specialty as role, 
            c.cabinet_name as hospital
        FROM doctor d
        JOIN users u ON d.id = u.id
        LEFT JOIN cabinet c ON d.cabinet_id = c.cabinet_id
        WHERE d.id = ?
    ";

    $stmt = $db->prepare($query);
    $stmt->execute([$doctorId]);
    $profile = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($profile) {
        $profile['profilePic'] = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";
        echo json_encode(["success" => true, "data" => $profile]);
    } else {
        echo json_encode(["success" => false, "message" => "Profile not found."]);
    }
} catch (Exception $e) {
    echo json_encode(["success" => false, "error" => $e->getMessage()]);
}