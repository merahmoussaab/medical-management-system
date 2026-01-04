<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json");

session_start();
require_once __DIR__ . '/../config/dbconn.php';

date_default_timezone_set('Africa/Algiers'); 

$doctorId = $_SESSION['user_id'] ?? NULL; 

try {
    $db = Database::get();
    $today = date('Y-m-d'); 

    // 1. COUNT TODAY: Total appointments for Dec 25th (regardless of status)
    $stmt1 = $db->prepare("SELECT COUNT(*) FROM appointment WHERE doctor_id = ? AND appointment_date = ?");
    $stmt1->execute([$doctorId, $today]);
    $todayCount = (int)$stmt1->fetchColumn();

    // 2. UPCOMING TABLE: Filtered to hide 'Completed', ordered, and limited to 6
    $stmt2 = $db->prepare("
        SELECT a.appointment_date, a.appointment_time, p.name, p.last_name, a.appointment_status 
        FROM appointment a 
        JOIN patient p ON a.patient_id = p.id 
        WHERE a.doctor_id = ? 
        AND a.appointment_date >= ? 
        AND a.appointment_status != 'Completed'
        ORDER BY a.appointment_date ASC, a.appointment_time ASC 
        LIMIT 6
    ");
    $stmt2->execute([$doctorId, $today]);
    $appointments = $stmt2->fetchAll(PDO::FETCH_ASSOC);

    // 3. PENDING CONFIRMATIONS:
    $stmt3 = $db->prepare("SELECT COUNT(*) FROM appointment WHERE doctor_id = ? AND appointment_status = 'Pending'");
    $stmt3->execute([$doctorId]);
    $pendingCount = (int)$stmt3->fetchColumn();

    // 4. TOTAL UNIQUE PATIENTS:
    $stmt4 = $db->prepare("SELECT COUNT(DISTINCT patient_id) FROM appointment WHERE doctor_id = ?");
    $stmt4->execute([$doctorId]);
    $totalPatients = (int)$stmt4->fetchColumn();

    // 5. TOTAL ASSISTANTS:
    $stmt5 = $db->prepare("SELECT COUNT(*) FROM assistant_doctor WHERE doctor_id = ?");
    $stmt5->execute([$doctorId]);
    $totalAssistants = (int)$stmt5->fetchColumn();

    // 6. TOTAL DOCTORS:
    $stmt6 = $db->query("SELECT COUNT(*) FROM doctor");
    $totalDoctors = (int)$stmt6->fetchColumn();

    echo json_encode([
        "success" => true,
        "summary" => [
            "today" => $todayCount,
            "next" => count($appointments) > 0 ? $appointments[0]['name'] . " " . $appointments[0]['last_name'] . " — " . date("H:i", strtotime($appointments[0]['appointment_time'])) : "None",
            "pending" => $pendingCount,
            "totalPatients" => $totalPatients,
            "totalAssistants" => $totalAssistants,
            "totalDoctors" => $totalDoctors
        ],
        "appointments" => $appointments
    ]);

} catch (Exception $e) {
    echo json_encode(["success" => false, "error" => $e->getMessage()]);
}
?>