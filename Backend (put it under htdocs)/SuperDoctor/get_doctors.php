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
            -- Logic: Star only shows if this doctor is the officially designated manager
            CASE 
                WHEN c.super_doctor_id = d.id THEN 1 
                ELSE 0 
            END AS is_super
        FROM doctor d
        LEFT JOIN users u ON d.id = u.id
        LEFT JOIN cabinet c ON d.cabinet_id = c.cabinet_id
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
            'is_super'     => (bool)$doc['is_super']
        ];
    }

    echo json_encode([
        'success' => true,
        'doctors' => $formattedDoctors
    ]);

} catch (PDOException $e) {
    // Log error for debugging but return a clean message
    error_log("Database Error: " . $e->getMessage());
    echo json_encode([
        'success' => false, 
        'error' => 'Database query failed'
    ]);
} catch (Exception $e) {
    echo json_encode([
        'success' => false, 
        'error' => $e->getMessage()
    ]);
}
?>