<?php
require_once '../config/cors.php';
require_once '../config/dbconn.php';

header("Content-Type: application/json");

$conn = Database::get();

if(isset($_GET['id'])) {
    $id = $_GET['id'];
    
    $stmt = $conn->prepare("SELECT a.*, p.name as patient_name, p.last_name as patient_last_name, p.pn as patient_phone, u.email as patient_email, d.fullname as doctor_name, c.cabinet_name as doctor_specialty
                            FROM appointment a 
                            JOIN patient p ON a.patient_id = p.id 
                            JOIN users u ON p.id = u.id
                            JOIN doctor d ON a.doctor_id = d.id 
                            JOIN cabinet c ON d.cabinet_id = c.cabinet_id
                            WHERE a.appointment_id = :id");
    $stmt->bindParam(':id', $id);
    $stmt->execute();
    
    if($stmt->rowCount() > 0) {
        $appointment = $stmt->fetch(PDO::FETCH_ASSOC);
        echo json_encode($appointment);
    } else {
        echo json_encode(["status" => "error", "message" => "Appointment not found"]);
    }
} else {
    $sql = "SELECT a.*, p.name as patient_name, p.last_name as patient_last_name, p.pn as patient_phone, u.email as patient_email, d.fullname as doctor_name, c.cabinet_name as doctor_specialty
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
            "time" => substr($app['appointment_time'], 0, 5), // Remove seconds
            "patientId" => $app['patient_id'],
            "patientName" => $app['patient_name'] . " " . $app['patient_last_name'],
            "patientEmail" => $app['patient_email'],
            "patientPhone" => $app['patient_phone'],
            "doctorName" => $app['doctor_name'],
            "doctorSpecialty" => $app['doctor_specialty'],
            "status" => $app['status'] ?? 'Scheduled', // Default if not in DB
            "notes" => $app['notes'] ?? '' // Default if not in DB
        ];
    }

    echo json_encode($formatted);
}
?>
