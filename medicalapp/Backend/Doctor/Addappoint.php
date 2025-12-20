<?php
// ------------------ Enable error reporting ------------------
ini_set('display_errors', 1);
error_reporting(E_ALL);

// ------------------ CORS headers ------------------
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

// ------------------ Include DB connection ------------------
require_once __DIR__ . '/../config/dbconn.php';

// ------------------ Appointment class ------------------
class Appointment {
    private $dbh;

    public function __construct($dbh) {
        $this->dbh = $dbh;
    }

    public function add($date, $time, $reason, $patient_id, $doctor_id, $cabinet_id) {
        try {
            $sql = "INSERT INTO appointment 
                    (appointment_date, appointment_time, appointment_reason, patient_id, doctor_id, cabinet_id)
                    VALUES (:date, :time, :reason, :patient_id, :doctor_id, :cabinet_id)";
            $stmt = $this->dbh->prepare($sql);
            $stmt->bindParam(':date', $date);
            $stmt->bindParam(':time', $time);
            $stmt->bindParam(':reason', $reason);
            $stmt->bindParam(':patient_id', $patient_id);
            $stmt->bindParam(':doctor_id', $doctor_id);
            $stmt->bindParam(':cabinet_id', $cabinet_id);
            $stmt->execute();

            // Return inserted ID for confirmation
            return $this->dbh->lastInsertId();
        } catch (PDOException $e) {
            throw new Exception("Insert failed: " . $e->getMessage());
        }
    }
}

// ------------------ Connect to DB ------------------
try {
    $connection = Database::get();
    $connection->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database connection failed: ' . $e->getMessage()]);
    exit;
}

// ------------------ Handle POST ------------------
if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    // Support JSON input (for Axios/fetch) or standard POST
    $input = json_decode(file_get_contents('php://input'), true);
    $cabinet_id = $_POST['cabinet'] ?? $input['cabinet'] ?? '';
    $patient_name = trim($_POST['patientname'] ?? $input['patientname'] ?? '');
    $doctor_name = trim($_POST['doctorname'] ?? $input['doctorname'] ?? '');
    $date = $_POST['date'] ?? $input['date'] ?? '';
    $time = $_POST['time'] ?? $input['time'] ?? '';
    $notes = trim($_POST['notes'] ?? $input['notes'] ?? '');

    // ------------------ Validate required fields ------------------
    if (!$cabinet_id || !$patient_name || !$doctor_name || !$date || !$time) {
        http_response_code(400);
        echo json_encode(['error' => 'Please fill all required fields.']);
        exit;
    }

    try {
        // ------------------ Get patient ID ------------------
        $stmt = $connection->prepare("SELECT id FROM patient WHERE name = :name LIMIT 1");
        $stmt->bindParam(':name', $patient_name);
        $stmt->execute();
        $patient = $stmt->fetch(PDO::FETCH_ASSOC);
        if (!$patient) {
            http_response_code(404);
            echo json_encode(['error' => 'Patient not found.']);
            exit;
        }
        $patient_id = $patient['id'];

        // ------------------ Get doctor ID ------------------
        $stmt = $connection->prepare("SELECT id FROM doctor WHERE fullname = :name LIMIT 1");
        $stmt->bindParam(':name', $doctor_name);
        $stmt->execute();
        $doctor = $stmt->fetch(PDO::FETCH_ASSOC);
        if (!$doctor) {
            http_response_code(404);
            echo json_encode(['error' => 'Doctor not found.']);
            exit;
        }
        $doctor_id = $doctor['id'];

        // ------------------ Insert appointment ------------------
        $appointment = new Appointment($connection);
        $insertedId = $appointment->add($date, $time, $notes, $patient_id, $doctor_id, $cabinet_id);

        echo json_encode([
            'success' => 'Appointment added successfully.',
            'appointment_id' => $insertedId
        ]);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => $e->getMessage()]);
    }

} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed.']);
}
