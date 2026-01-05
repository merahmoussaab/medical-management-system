<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/dbconn.php';

header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

try {
    $db = Database::get();

    $stmt = $db->query("
        SELECT 
            a.id,
            a.fullname AS name,
            a.pn AS contact,
            COALESCE(c.cabinet_name, 'Unassigned') AS department,
            (
                SELECT GROUP_CONCAT(d.fullname SEPARATOR ', ')
                FROM assistant_doctor ad
                JOIN doctor d ON ad.doctor_id = d.id
                WHERE ad.assistant_id = a.id
            ) AS assigned_doctors
        FROM assistant a
        LEFT JOIN cabinet c ON a.cabinet_id = c.cabinet_id
        ORDER BY a.id DESC
    ");

    $assistants = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        'success' => true,
        'assistants' => $assistants
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}