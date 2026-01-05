<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/dbconn.php';

$data = json_decode(file_get_contents("php://input"));

if(!isset($data->patientId, $data->doctorId, $data->date, $data->timeSlot, $data->cabinet)) {
    echo json_encode(["status" => "error", "message" => "All fields (Patient, Doctor, Cabinet, Date, Time) are required."]);
    exit;
}

// Validation: Date cannot be in the past
$inputDate = new DateTime($data->date);
$today = new DateTime(date('Y-m-d'));
if ($inputDate < $today) {
    echo json_encode(["status" => "error", "message" => "You cannot book an appointment in the past."]);
    exit;
}

try {
    $conn = Database::get();
    // Convert 12-hour AM/PM to 24-hour SQL format (09:00 AM -> 09:00:00)
    $time = date("H:i:s", strtotime($data->timeSlot));

    // Conflict check
    $stmtCheck = $conn->prepare("SELECT appointment_id FROM appointment WHERE appointment_date = :d AND appointment_time = :t AND doctor_id = :doc");
    $stmtCheck->execute([':d' => $data->date, ':t' => $time, ':doc' => $data->doctorId]);

    if($stmtCheck->rowCount() > 0) {
        echo json_encode(["status" => "error", "message" => "This time is already booked for this doctor."]);
        exit;
    }

    $sql = "INSERT INTO appointment (appointment_date, appointment_time, appointment_reason, appointment_status, patient_id, doctor_id, cabinet_id) 
            VALUES (:date, :time, 'Routine Checkup', 'Pending', :p_id, :d_id, :c_id)";
    
    $stmt = $conn->prepare($sql);
    $stmt->execute([
        ':date' => $data->date,
        ':time' => $time,
        ':p_id' => $data->patientId,
        ':d_id' => $data->doctorId,
        ':c_id' => $data->cabinet
    ]);

    echo json_encode(["status" => "success"]);

} catch (Exception $e) {
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
?>