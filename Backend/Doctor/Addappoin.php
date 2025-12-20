<?php
// -----------------------
// Enable PHP error reporting (for debugging)
// -----------------------
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// -----------------------
// CORS & Preflight Setup
// -----------------------
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

// Handle OPTIONS preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// -----------------------
// Database Connection
// -----------------------
require_once __DIR__ . '/../config/dbconn.php';

try {
    $connection = Database::get();
    $connection->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database connection failed: ' . $e->getMessage()]);
    exit;
}

// -----------------------
// Appointment Class
// -----------------------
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

            return $this->dbh->lastInsertId();
        } catch (PDOException $e) {
            throw new Exception("Insert failed: " . $e->getMessage());
        }
    }
}

// -----------------------
// Handle POST Request
// -----------------------
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);

    // Get data from request
    $cabinet_id = $input['cabinet'] ?? '';
    $patient_name = trim($input['patientname'] ?? '');
    $doctor_name = trim($input['doctorname'] ?? '');
    $date = $input['date'] ?? '';
    $time = $input['time'] ?? '';
    $notes = trim($input['notes'] ?? '');

    // Validation
    if (!$cabinet_id || !$patient_name || !$doctor_name || !$date || !$time) {
        http_response_code(400);
        echo json_encode(['error' => 'Please fill all required fields.']);
        exit;
    }

    try {
        // -----------------------
        // Fetch patient ID
        // Table: patient
        // PK: id, Columns: name, last_name
        // -----------------------
        $stmt = $connection->prepare(
            "SELECT id FROM patient WHERE CONCAT(name, ' ', last_name) = :name LIMIT 1"
        );
        $stmt->bindParam(':name', $patient_name);
        $stmt->execute();
        $patient = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$patient) {
            echo json_encode(['error' => 'Patient not found.']);
            exit;
        }
        $patient_id = $patient['id'];

        // -----------------------
        // Fetch doctor ID
        // Table: doctor
        // PK: id, Column: fullname
        // -----------------------
        $stmt = $connection->prepare(
            "SELECT id FROM doctor WHERE fullname = :name LIMIT 1"
        );
        $stmt->bindParam(':name', $doctor_name);
        $stmt->execute();
        $doctor = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$doctor) {
            echo json_encode(['error' => 'Doctor not found.']);
            exit;
        }
        $doctor_id = $doctor['id'];

        // -----------------------
        // Insert appointment
        // Table: appointment
        // Columns: appointment_date, appointment_time, appointment_reason, patient_id, doctor_id, cabinet_id
        // -----------------------
        $appointment = new Appointment($connection);
        $insertedId = $appointment->add($date, $time, $notes, $patient_id, $doctor_id, $cabinet_id);

        echo json_encode([
            'success' => 'Appointment added successfully.',
            'appointment_id' => $insertedId
        ]);

    } catch (PDOException $e) {
        echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
    } catch (Exception $e) {
        echo json_encode(['error' => 'Server error: ' . $e->getMessage()]);
    }

} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed.']);
}
