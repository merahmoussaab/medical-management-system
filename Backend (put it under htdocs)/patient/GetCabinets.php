<?php

header("Access-Control-Allow-Origin: http://localhost:5173"); 
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

// Important : Gérer la requête de pré-vérification OPTIONS
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}

require_once '../../config/dbconn.php';

try {
    $db = Database::get();

    
    $stmt = $db->query("
        SELECT c.*, COUNT(u.user_id) as doctor_count 
        FROM cabinets c 
        LEFT JOIN users u ON u.cabinet_id = c.cabinet_id AND u.role = 'doctor'
        GROUP BY c.cabinet_id
    ");
    $cabinets = $stmt->fetchAll();

    echo json_encode(['success' => true, 'cabinets' => $cabinets]);

} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => 'Database error: ' . $e->getMessage()]);
}
?>
