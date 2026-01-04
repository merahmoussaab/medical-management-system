<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit();

session_start();
require_once '../../config/dbconn.php';

// Si pas de session, on utilise un ID de test (à supprimer en production)
$patient_id = isset($_SESSION['user_id']) ? $_SESSION['user_id'] : 1;

try {
    $db = Database::get();

    // 1. Récupérer les docteurs et leurs statistiques
    // Note : On suppose que les notes sont stockées dans une table ou colonnes de la table doctor
    $stmt = $db->query("SELECT 
        id, 
        fullname as name, 
        specialty as speciality, 
        cabinet_name as cabinet, 
        distance, 
        price,
        reception, place, hygiene, punctuality, equipment, competence
        FROM doctor");
    $doctors = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // 2. Récupérer le prochain rendez-vous
    $stmtDate = $db->prepare("SELECT a.appointment_date, a.appointment_time, d.fullname 
                               FROM appointment a 
                               JOIN doctor d ON a.doctor_id = d.id 
                               WHERE a.patient_id = ? AND a.appointment_date >= CURDATE() 
                               ORDER BY a.appointment_date ASC LIMIT 1");
    $stmtDate->execute([$patient_id]);
    $nextApp = $stmtDate->fetch(PDO::FETCH_ASSOC);

    echo json_encode([
        'success' => true,
        'doctors' => $doctors ?: [],
        'nextAppointment' => $nextApp ?: null
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}