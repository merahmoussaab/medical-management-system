<?php
require_once __DIR__ . '/../config/cors.php'; 
require_once __DIR__ . '/../config/dbconn.php';

header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$db = Database::get();

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit();
}

try {
    $query = "
        SELECT 
            d.id,
            d.fullname,
            d.pn AS phone,
            d.experience,
            d.specialty,
            d.cabinet_id,
            c.cabinet_name,
            u.email,
            -- Check if doctor is in super_doctor table OR is the cabinet manager
            CASE 
                WHEN sd.id IS NOT NULL THEN 1
                WHEN c.super_doctor_id = d.id THEN 1 
                ELSE 0 
            END AS is_super_flag
        FROM doctor d
        LEFT JOIN users u ON d.id = u.id
        LEFT JOIN cabinet c ON d.cabinet_id = c.cabinet_id
        LEFT JOIN super_doctor sd ON d.id = sd.id
        ORDER BY d.fullname ASC
    ";

    $stmt = $db->query($query);
    $doctors = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $formattedDoctors = [];
    foreach ($doctors as $doc) {
        $formattedDoctors[] = [
            'id'           => (int)$doc['id'],
            'name'         => $doc['fullname'] ?? 'N/A',
            'email'        => $doc['email'] ?? 'No Email',
            'phone'        => $doc['phone'] ?? 'N/A',
            'specialty'    => $doc['specialty'] ?? 'N/A',
            'experience'   => (int)($doc['experience'] ?? 0),
            'cabinet_id'   => $doc['cabinet_id'] ? (int)$doc['cabinet_id'] : null,
            'cabinet_name' => $doc['cabinet_name'] ?? 'Unassigned',
            // Return explicit boolean for React
            'is_super'     => (int)$doc['is_super_flag'] === 1
        ];
    }

    echo json_encode([
        'success' => true,
        'doctors' => $formattedDoctors
    ]);

} catch (Exception $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
?>