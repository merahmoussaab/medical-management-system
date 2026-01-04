<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit; }

session_start();
require_once __DIR__ . '/../config/dbconn.php';

$doctorId = $_SESSION['user_id'] ?? null; 
$input = json_decode(file_get_contents("php://input"), true);

try {
    $db = Database::get();
    if (!$doctorId) { throw new Exception("Unauthorized."); }

    // 1. Get the Day Name from the requested date (e.g., "2026-01-06" -> "tuesday")
    $requestedDate = $input['date']; 
    $dayOfWeek = strtolower(date('l', strtotime($requestedDate)));

    $checkSchedule = $db->prepare("
        SELECT cd.day_id 
        FROM cabinet_day cd
        JOIN days d ON cd.day_id = d.day_id
        JOIN doctor doc ON doc.cabinet_id = cd.cabinet_id
        WHERE doc.id = ? AND LOWER(d.day_name) = ?
    ");
    $checkSchedule->execute([$doctorId, $dayOfWeek]);
    
    // If no row is found, it means the doctor is (Closed)
    if (!$checkSchedule->fetch()) {
        throw new Exception("The doctor is closed on " . ucfirst($dayOfWeek) . "s. Appointment cannot be created.");
    }

    // 3. CHECK: Is this specific time slot already booked?
    $checkConflict = $db->prepare("SELECT appointment_id FROM appointment WHERE doctor_id = ? AND appointment_date = ? AND appointment_time = ?");
    $checkConflict->execute([$doctorId, $requestedDate, $input['time']]);
    if ($checkConflict->fetch()) {
        throw new Exception("This time slot is already booked.");
    }

    // 4. Get Cabinet ID for the doctor
    $stmtCab = $db->prepare("SELECT cabinet_id FROM doctor WHERE id = ?");
    $stmtCab->execute([$doctorId]);
    $cabinetId = $stmtCab->fetchColumn();

    // 5. INSERT the appointment
    $stmt = $db->prepare("INSERT INTO appointment 
        (appointment_date, appointment_time, appointment_reason, patient_id, doctor_id, cabinet_id, appointment_status) 
        VALUES (?, ?, ?, ?, ?, ?, 'Pending')");
    
    $stmt->execute([
        $requestedDate, 
        $input['time'], 
        $input['reason'], 
        $input['patient_id'], 
        $doctorId, 
        $cabinetId
    ]);

    echo json_encode(["success" => true, "message" => "Appointment created successfully!"]);

} catch (Exception $e) {
    // This returns the error message (e.g. "Doctor is closed on Tuesdays")
    echo json_encode(["success" => false, "error" => $e->getMessage()]);
}
?>