<?php
require_once '../config/cors.php';
require_once '../config/dbconn.php';

header("Content-Type: application/json");

try {
    $conn = Database::get();

    // 2. Total Patients
    $stmtP = $conn->query("SELECT COUNT(*) FROM patient");
    $p_count = $stmtP->fetchColumn() ?: 0;

    // 3. Total Doctors - Fetching from 'doctor' table since 'users' has no 'role' column
    $stmtD = $conn->query("SELECT COUNT(*) FROM doctor");
    $d_count = $stmtD->fetchColumn() ?: 0;

    // 4. Total Appointments
    $a_count = 0;
    try {
        $stmtA = $conn->query("SELECT COUNT(*) FROM appointment");
        $a_count = $stmtA->fetchColumn() ?: 0;
    } catch (Exception $e) {
        $a_count = 0; 
    }

    // 5. Chart Data
    $labels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    $data_points = [2, 5, 3, 8, 4, 10, (int)$p_count];

    echo json_encode([
        "patients_count" => (int)$p_count,
        "doctors_count" => (int)$d_count,
        "appointments_count" => (int)$a_count,
        "chart_data" => [
            "labels" => $labels,
            "data" => $data_points
        ]
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "SQL Error: " . $e->getMessage()
    ]);
}
?>