<?php
// On démarre la session simplement
session_start(); 

// Configuration CORS indispensable pour React
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header('Content-Type: application/json');

// Gestion du preflight (requête OPTIONS d'Axios)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit();
}

require_once '../../config/dbconn.php';

/**
 * GESTION DE LA SESSION
 * Si la session est vide (ex: l'utilisateur n'est pas passé par login.php),
 * on utilise l'ID 1 par défaut pour permettre l'affichage des données.
 */
$patient_id = isset($_SESSION['user_id']) ? $_SESSION['user_id'] : 1; 

try {
    $db = Database::get();

    // 1. Récupérer les informations du patient
    $userStmt = $db->prepare("SELECT name, last_name FROM patient WHERE id = ?");
    $userStmt->execute([$patient_id]);
    $user = $userStmt->fetch(PDO::FETCH_ASSOC);
    $full_name = $user ? $user['name'] . " " . $user['last_name'] : "Patient Test";

    // 2. Fetch Upcoming (Rendez-vous futurs ou aujourd'hui)
    $stmt = $db->prepare("SELECT a.appointment_id, a.appointment_date as date, a.appointment_time as time, d.fullname as doctor_name 
                          FROM appointment a 
                          JOIN doctor d ON a.doctor_id = d.id 
                          WHERE a.patient_id = ? AND a.appointment_date >= CURDATE()
                          ORDER BY a.appointment_date ASC");
    $stmt->execute([$patient_id]);
    $upcoming = $stmt->fetchAll(PDO::FETCH_ASSOC) ?: [];

    // 3. Fetch Past (Historique)
    $stmt = $db->prepare("SELECT a.appointment_id, a.appointment_date as date, a.appointment_time as time, a.appointment_status as status, d.fullname as doctor_name 
                          FROM appointment a 
                          JOIN doctor d ON a.doctor_id = d.id 
                          WHERE a.patient_id = ? AND a.appointment_date < CURDATE()
                          ORDER BY a.appointment_date DESC");
    $stmt->execute([$patient_id]);
    $past = $stmt->fetchAll(PDO::FETCH_ASSOC) ?: [];

    // Réponse JSON
    echo json_encode([
        'success' => true, 
        'username' => $full_name,
        'upcoming' => $upcoming, 
        'past' => $past
    ]);

} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => "Database error: " . $e->getMessage()]);
}
?>