<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit; }

session_start();
require_once __DIR__ . '/../config/dbconn.php';

$superDoctorId = $_SESSION['user_id'] ?? null; 
$input = json_decode(file_get_contents("php://input"), true);

try {
    $db = Database::get();
    if (!$superDoctorId) { throw new Exception("Unauthorized."); }

    $requestedDate = $input['date']; 
    $dayOfWeek = strtolower(date('l', strtotime($requestedDate)));

    
    $checkSchedule = $db->prepare("
        SELECT cd.day_id 
        FROM cabinet_day cd
        JOIN days d ON cd.day_id = d.day_id
        JOIN cabinet cab ON cab.cabinet_id = cd.cabinet_id
        WHERE cab.super_doctor_id = ? AND LOWER(d.day_name) = ?
    ");
    $checkSchedule->execute([$superDoctorId, $dayOfWeek]);
    
    if (!$checkSchedule->fetch()) {
        throw new Exception("The cabinet is closed on " . ucfirst($dayOfWeek) . "s.");
    }

    // 2. Check for time conflicts 
    // (Searching appointments where this super doctor is the provider)
    $checkConflict = $db->prepare("SELECT appointment_id FROM appointment WHERE doctor_id = ? AND appointment_date = ? AND appointment_time = ?");
    $checkConflict->execute([$superDoctorId, $requestedDate, $input['time']]);
    if ($checkConflict->fetch()) {
        throw new Exception("This time slot is already booked.");
    }

    // 3. Get Cabinet ID
    $stmtCab = $db->prepare("SELECT cabinet_id FROM super_doctor WHERE id = ?");
    $stmtCab->execute([$superDoctorId]);
    $cabinetId = $stmtCab->fetchColumn();

    // 4. Insert Appointment
    // NOTE: If your SQL 'appointment' table doctor_id strictly references the 'doctor' table, 
    // this might fail unless you have a corresponding ID in the doctor table.
    $stmt = $db->prepare("INSERT INTO appointment 
        (appointment_date, appointment_time, appointment_reason, patient_id, doctor_id, cabinet_id, appointment_status) 
        VALUES (?, ?, ?, ?, ?, ?, 'Pending')");
    
    $stmt->execute([
        $requestedDate, 
        $input['time'], 
        $input['reason'], 
        $input['patient_id'], 
        $superDoctorId, // Assumes super_doctor.id is acceptable in this column
        $cabinetId
    ]);

    echo json_encode(["success" => true, "message" => "Appointment created by Super Doctor!"]);

} catch (Exception $e) {
    echo json_encode(["success" => false, "error" => $e->getMessage()]);
}
?>