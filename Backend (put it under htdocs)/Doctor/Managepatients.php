<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit(0);

require_once __DIR__ . '/../config/dbconn.php';

try {
    $db = Database::get();
    
    // 1. Fetch Patients (joining patient and users on ID)
    // Matches your SQL: patient(id) and users(id)
    $p_sql = "SELECT p.id, p.name, p.last_name, p.pn, u.email 
              FROM patient p 
              LEFT JOIN users u ON u.id = p.id 
              ORDER BY p.name ASC";
    $p_stmt = $db->prepare($p_sql);
    $p_stmt->execute();
    $patients = $p_stmt->fetchAll(PDO::FETCH_ASSOC);

    // 2. Fetch Cabinets (Corrected to match your SQL: cabinet_id, cabinet_name)
    $c_stmt = $db->query("SELECT cabinet_id, cabinet_name FROM cabinet ORDER BY cabinet_name ASC");
    $cabinets = $c_stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "patients" => $patients ? $patients : [],
        "cabinets" => $cabinets ? $cabinets : []
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["error" => "Database Error: " . $e->getMessage()]);
}
?>