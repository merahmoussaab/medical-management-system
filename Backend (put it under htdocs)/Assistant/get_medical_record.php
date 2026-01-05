<?php
require_once '../config/cors.php';
require_once '../config/dbconn.php';

header("Content-Type: application/json");

if(isset($_GET['patient_id'])) {
    $patient_id = $_GET['patient_id'];
    
    try {
        $conn = Database::get();
        
        // Fetch patient info
        $stmtPatient = $conn->prepare("SELECT p.*, u.email FROM patient p JOIN users u ON p.id = u.id WHERE p.id = :id");
        $stmtPatient->bindParam(':id', $patient_id);
        $stmtPatient->execute();
        $patient = $stmtPatient->fetch(PDO::FETCH_ASSOC);

        if(!$patient) {
            echo json_encode(["status" => "error", "message" => "Patient not found"]);
            exit();
        }

        // Fetch medical record
        $stmtRecord = $conn->prepare("SELECT * FROM medical_record WHERE patient_id = :id");
        $stmtRecord->bindParam(':id', $patient_id);
        $stmtRecord->execute();
        $record = $stmtRecord->fetch(PDO::FETCH_ASSOC);

        // Fetch consultations (history)
        $stmtConsultations = $conn->prepare("SELECT c.*, d.fullname as doctor_name FROM consultation c JOIN doctor d ON c.doctor_id = d.id WHERE c.patient_id = :id ORDER BY consultation_date DESC");
        $stmtConsultations->bindParam(':id', $patient_id);
        $stmtConsultations->execute();
        $consultations = $stmtConsultations->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            "patient" => $patient,
            "record" => $record,
            "consultations" => $consultations
        ]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => $e->getMessage()]);
    }

} else {
    echo json_encode(["status" => "error", "message" => "Patient ID is required"]);
}
?>
