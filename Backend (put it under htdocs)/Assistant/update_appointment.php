<?php
require_once '../config/cors.php';
require_once '../config/dbconn.php';

header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"));

if(isset($data->id) && isset($data->doctorId) && isset($data->date) && isset($data->timeSlot)) {
    
    try {
        $conn = Database::get();
        
        // Check if slot is taken (excluding current appointment)
        $stmtCheck = $conn->prepare("SELECT * FROM appointment WHERE appointment_date = :date AND appointment_time = :time AND doctor_id = :doctor_id AND appointment_id != :id");
        $time = date("H:i:s", strtotime($data->timeSlot));
        
        $stmtCheck->bindParam(':date', $data->date);
        $stmtCheck->bindParam(':time', $time);
        $stmtCheck->bindParam(':doctor_id', $data->doctorId);
        $stmtCheck->bindParam(':id', $data->id);
        $stmtCheck->execute();

        if($stmtCheck->rowCount() > 0) {
            echo json_encode(["status" => "error", "message" => "Time slot already taken for this doctor"]);
            exit();
        }

        $stmt = $conn->prepare("UPDATE appointment SET appointment_date = :date, appointment_time = :time, doctor_id = :doctor_id WHERE appointment_id = :id");
        
        $stmt->bindParam(':date', $data->date);
        $stmt->bindParam(':time', $time);
        $stmt->bindParam(':doctor_id', $data->doctorId);
        $stmt->bindParam(':id', $data->id);
        
        if($stmt->execute()) {
            echo json_encode(["status" => "success", "message" => "Appointment updated successfully"]);
        } else {
            echo json_encode(["status" => "error", "message" => "Failed to update appointment"]);
        }
    } catch(Exception $e) {
        echo json_encode(["status" => "error", "message" => "Error: " . $e->getMessage()]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Incomplete data"]);
}
?>
