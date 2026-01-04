<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

session_start();
require_once __DIR__ . '/../config/dbconn.php';

$appId = $_GET['id'] ?? null;

if (!$appId) {
    echo json_encode(["success" => false, "error" => "ID missing"]);
    exit;
}

try {
    $db = Database::get();
    
    // SQL joining appointment (a), patient (p), and users (u)
    // p.id links to u.id for the email
    $stmt = $db->prepare("
        SELECT 
            a.appointment_date, 
            a.appointment_time, 
            a.appointment_status,
            p.name, 
            p.last_name, 
            p.dob, 
            p.pn,
            u.email
        FROM appointment a
        JOIN patient p ON a.patient_id = p.id
        JOIN users u ON p.id = u.id
        WHERE a.appointment_id = ?
    ");
    
    $stmt->execute([$appId]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($row) {
        echo json_encode([
            "success" => true,
            "data" => [
                "date" => $row['appointment_date'],
                "time" => $row['appointment_time'],
                "status" => $row['appointment_status'],
                "patient" => [
                    "name" => $row['name'] . " " . $row['last_name'],
                    "birthday" => $row['dob'], // From patient table
                    "email" => $row['email'],   // From users table
                    "phone" => $row['pn']      // From patient table
                ]
            ]
        ]);
    } else {
        echo json_encode(["success" => false, "error" => "No record found for ID: " . $appId]);
    }

} catch (Exception $e) {
    echo json_encode(["success" => false, "error" => "Database Error: " . $e->getMessage()]);
}
?>