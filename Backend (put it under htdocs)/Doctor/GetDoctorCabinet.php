<?php
// 1. Session must be configured before starting
ini_set('session.cookie_samesite', 'Lax');
session_start();

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");

require_once __DIR__ . '/../config/dbconn.php';

// Debugging: Check if user_id is actually in the session
$doctorId = $_SESSION['user_id'] ?? null;
$patientId = $_GET['patient_id'] ?? null;

if (!$doctorId) {
    echo json_encode(["success" => false, "error" => "SESSION_MISSING", "debug" => "No user_id found in session."]);
    exit;
}

try {
    $db = Database::get();

    // 2. Fetch Cabinet (Added cabinet_id to the SELECT)
    $cabQuery = "SELECT c.cabinet_id, c.cabinet_name FROM cabinet c 
                 INNER JOIN doctor d ON d.cabinet_id = c.cabinet_id 
                 WHERE d.id = ?";
    $cabStmt = $db->prepare($cabQuery);
    $cabStmt->execute([$doctorId]);
    $cabinet = $cabStmt->fetch(PDO::FETCH_ASSOC);

    // 3. Fetch Availability
    $availQuery = "SELECT week, day, from_time, to_time, works 
                   FROM doctor_availability 
                   WHERE doctor_id = ?"; 
    $availStmt = $db->prepare($availQuery);
    $availStmt->execute([$doctorId]);
    $availability = $availStmt->fetchAll(PDO::FETCH_ASSOC);

    // 4. Fetch Patient Name
    $patientName = "Patient";
    if ($patientId) {
        $patStmt = $db->prepare("SELECT name, last_name FROM patient WHERE id = ?");
        $patStmt->execute([$patientId]);
        $patient = $patStmt->fetch(PDO::FETCH_ASSOC);
        if ($patient) $patientName = $patient['name'] . " " . $patient['last_name'];
    }

    echo json_encode([
        "success" => true,
        "doctor_id_used" => $doctorId,
        "rows_found" => count($availability),
        "cabinet_id" => $cabinet['cabinet_id'] ?? null, // Added for the Save function
        "cabinet_name" => $cabinet['cabinet_name'] ?? "General Cabinet",
        "availability" => $availability,
        "patient_name" => $patientName
    ]);

} catch (Exception $e) {
    echo json_encode(["success" => false, "error" => $e->getMessage()]);
}