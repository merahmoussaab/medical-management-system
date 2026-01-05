<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Credentials: true");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once '../config/dbconn.php';

$patient_id = $_GET['id'] ?? null;

if (!$patient_id) {
    echo json_encode(['success' => false, 'error' => 'ID du patient manquant']);
    exit;
}

try {
    $db = Database::get();

    // 1. Récupérer les informations du patient (table patient)
    $stmtUser = $db->prepare("SELECT name FROM patient WHERE id = ?");
    $stmtUser->execute([$patient_id]);
    $user = $stmtUser->fetch(PDO::FETCH_ASSOC);

    // 2. Récupérer les rendez-vous avec jointure sur le docteur
    // On utilise les noms de colonnes exacts : appointment_date, appointment_time, appointment_status
    $sql = "SELECT 
                a.appointment_id, 
                a.appointment_date as date, 
                a.appointment_time as time, 
                a.appointment_status as status, 
                d.fullname as doctor_name 
            FROM appointment a
            JOIN doctor d ON a.doctor_id = d.id
            WHERE a.patient_id = ?
            ORDER BY a.appointment_date DESC, a.appointment_time ASC";
    
    $stmt = $db->prepare($sql);
    $stmt->execute([$patient_id]);
    $appointments = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // 3. Séparation en catégories (À venir vs Historique)
    $today = date('Y-m-d');
    $upcoming = [];
    $past = [];

    foreach ($appointments as $appt) {
        // Un rendez-vous est "upcoming" s'il est aujourd'hui ou plus tard et non annulé
        if ($appt['date'] >= $today && $appt['status'] !== 'Cancelled') {
            $upcoming[] = $appt;
        } else {
            $past[] = $appt;
        }
    }

    // Réponse JSON structurée pour le Frontend React
    echo json_encode([
        'success' => true,
        'username' => $user['name'] ?? 'Patient',
        'upcoming' => $upcoming,
        'past' => $past
    ]);

} catch (PDOException $e) {
    // En cas d'erreur SQL, on renvoie le message d'erreur
    echo json_encode(['success' => false, 'error' => 'Erreur de base de données : ' . $e->getMessage()]);
}
?>