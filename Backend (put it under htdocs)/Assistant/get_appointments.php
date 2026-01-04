<?php
require_once '../config/cors.php';
require_once '../config/dbconn.php';

header("Content-Type: application/json");

$conn = Database::get();

if(isset($_GET['id'])) {
    $id = $_GET['id'];
    
    $stmt = $conn->prepare("SELECT a.appointment_id, a.doctor_id, a.appointment_date, a.appointment_time, a.patient_id, a.appointment_status as status, a.appointment_reason as notes,
                            p.name as patient_name, p.last_name as patient_last_name, p.pn as patient_phone, u.email as patient_email, 
                            d.fullname as doctor_name, c.cabinet_name as doctor_specialty
                            FROM appointment a 
                            JOIN patient p ON a.patient_id = p.id 
                            JOIN users u ON p.id = u.id
                            JOIN doctor d ON a.doctor_id = d.id 
                            JOIN cabinet c ON d.cabinet_id = c.cabinet_id
                            WHERE a.appointment_id = :id");
    $stmt->bindParam(':id', $id);
    $stmt->execute();
    
    if($stmt->rowCount() > 0) {
        $app = $stmt->fetch(PDO::FETCH_ASSOC);
        echo json_encode([
            "appointment_id" => $app['appointment_id'],
            "doctor_id" => $app['doctor_id'],
            "appointment_date" => $app['appointment_date'],
            "appointment_time" => substr($app['appointment_time'], 0, 5),
            "patient_id" => $app['patient_id'],
            "patient_name" => $app['patient_name'],
            "patient_last_name" => $app['patient_last_name'],
            "patient_email" => $app['patient_email'],
            "patient_phone" => $app['patient_phone'],
            "doctor_name" => $app['doctor_name'],
            "doctor_specialty" => $app['doctor_specialty'],
            "status" => $app['status'],
            "notes" => $app['notes']
        ]);
    } else {
        echo json_encode(["status" => "error", "message" => "Appointment not found"]);
    }
} else {
    $sql = "SELECT a.appointment_id, a.doctor_id, a.appointment_date, a.appointment_time, a.patient_id, a.appointment_status as status, a.appointment_reason as notes,
            p.name as patient_name, p.last_name as patient_last_name, p.pn as patient_phone, u.email as patient_email, 
            d.fullname as doctor_name, c.cabinet_name as doctor_specialty
            FROM appointment a 
            JOIN patient p ON a.patient_id = p.id 
            JOIN users u ON p.id = u.id
            JOIN doctor d ON a.doctor_id = d.id 
            JOIN cabinet c ON d.cabinet_id = c.cabinet_id
            ORDER BY a.appointment_date, a.appointment_time";

    $stmt = $conn->prepare($sql);
    $stmt->execute();
    $appointments = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $formatted = [];
    foreach($appointments as $app) {
        $formatted[] = [
            "id" => $app['appointment_id'],
            "doctorId" => $app['doctor_id'],
            "date" => $app['appointment_date'],
            "time" => substr($app['appointment_time'], 0, 5),
            "patientId" => $app['patient_id'],
            "patientName" => $app['patient_name'] . " " . $app['patient_last_name'],
            "patientEmail" => $app['patient_email'],
            "patientPhone" => $app['patient_phone'],
            "doctorName" => $app['doctor_name'],
            "doctorSpecialty" => $app['doctor_specialty'],
            "status" => $app['status'],
            "notes" => $app['notes']
        ];
    }

    echo json_encode($formatted);
}
?>
