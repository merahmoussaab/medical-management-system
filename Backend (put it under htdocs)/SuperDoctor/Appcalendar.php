<?php
require_once __DIR__ . '/../config/dbconn.php';
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit();

session_start();
$db = Database::get();
$doctorId = $_SESSION['user_id'] ?? 1; 

try {
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $action = $_GET['action'] ?? '';

        if ($action === 'init') {
            $stmtDoc = $db->prepare("SELECT d.id, d.fullname, d.specialty, d.pn as phone, u.email, d.cabinet_id FROM doctor d JOIN users u ON d.id = u.id WHERE d.id = ?");
            $stmtDoc->execute([$doctorId]);
            $doctor = $stmtDoc->fetch(PDO::FETCH_ASSOC);

            $stmtPatients = $db->query("SELECT id, CONCAT(name, ' ', last_name) AS name FROM patient");
            $patients = $stmtPatients->fetchAll(PDO::FETCH_ASSOC);

            // Fetch working days for the cabinet
            $stmtAvail = $db->prepare("
                SELECT LOWER(d.day_name) as day_name, d.day_start, d.day_end 
                FROM days d 
                JOIN cabinet_day cd ON d.day_id = cd.day_id 
                WHERE cd.cabinet_id = ?
            ");
            $stmtAvail->execute([$doctor['cabinet_id']]);
            $availability = $stmtAvail->fetchAll(PDO::FETCH_ASSOC);

            echo json_encode(['success' => true, 'doctor' => $doctor, 'patients' => $patients, 'availability' => $availability]);
        } 
        elseif ($action === 'fetch_appointments') {
            $date = $_GET['date'] ?? date('Y-m-d');
            $stmt = $db->prepare("
                SELECT a.appointment_id as id, a.doctor_id as doctorId, a.appointment_date as date, 
                       TIME_FORMAT(a.appointment_time, '%H:%i') as time, a.patient_id as patientId, 
                       CONCAT(p.name, ' ', p.last_name) as patientName
                FROM appointment a JOIN patient p ON a.patient_id = p.id
                WHERE a.doctor_id = ? AND a.appointment_date = ?
            ");
            $stmt->execute([$doctorId, $date]);
            echo json_encode(['success' => true, 'appointments' => $stmt->fetchAll(PDO::FETCH_ASSOC)]);
        }
    }

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $data = json_decode(file_get_contents('php://input'), true);
        $stmtCab = $db->prepare("SELECT cabinet_id FROM doctor WHERE id = ?");
        $stmtCab->execute([$doctorId]);
        $cab = $stmtCab->fetch();

        $stmt = $db->prepare("
            INSERT INTO appointment (appointment_date, appointment_time, appointment_reason, patient_id, doctor_id, cabinet_id) 
            VALUES (?, ?, 'Routine Checkup', ?, ?, ?)
        ");
        $stmt->execute([$data['date'], $data['time'], $data['patientId'], $doctorId, $cab['cabinet_id']]);
        echo json_encode(['success' => true, 'id' => $db->lastInsertId()]);
    }
} catch (Exception $e) { echo json_encode(['success' => false, 'error' => $e->getMessage()]); }