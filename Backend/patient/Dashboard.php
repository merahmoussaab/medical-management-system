<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Credentials: true");


if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(); 
}

session_start();
require_once '../config/dbconn.php';

// Si pas de session, on utilise un ID de test (à supprimer en production)
$patient_id = isset($_SESSION['user_id']) ? $_SESSION['user_id'] : 1;

// Dashboard.php corrigé
try {
    $db = Database::get();

    // Récupérer les docteurs avec les infos de leur cabinet
    $stmt = $db->query("SELECT 
        d.id, 
        d.fullname as name, 
        d.specialty as speciality, 
        c.cabinet_name as cabinet, 
        0 as distance, -- Valeur par défaut si non stockée
        d.experience as price, -- ou une autre colonne pour le prix
        -- On récupère les moyennes de feedback si elles existent
        COALESCE(AVG(f.reception), 0) as reception,
        COALESCE(AVG(f.place), 0) as place,
        COALESCE(AVG(f.hygiene), 0) as hygiene,
        COALESCE(AVG(f.punctuality), 0) as punctuality,
        COALESCE(AVG(f.equipment), 0) as equipment,
        COALESCE(AVG(f.competence), 0) as competence
        FROM doctor d
        LEFT JOIN cabinet c ON d.cabinet_id = c.cabinet_id
        LEFT JOIN feedback f ON d.id = f.doctor_id
        GROUP BY d.id");
    $doctors = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Récupérer le prochain rendez-vous pour le patient
    $stmtDate = $db->prepare("SELECT a.appointment_date, a.appointment_time, d.fullname 
                               FROM appointment a 
                               JOIN doctor d ON a.doctor_id = d.id 
                               WHERE a.patient_id = ? AND a.appointment_date >= CURDATE() 
                               ORDER BY a.appointment_date ASC LIMIT 1");
    $stmtDate->execute([$patient_id]);
    $nextApp = $stmtDate->fetch(PDO::FETCH_ASSOC);

    echo json_encode([
        'success' => true,
        'doctors' => $doctors,
        'nextAppointment' => $nextApp ?: null
    ]);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
?>  