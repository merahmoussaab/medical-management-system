<?php
// Include CORS and DB Connection
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/dbconn.php';

header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

try {
    // IMPORTANT: Access the DB instance using your singleton
    $db = Database::get();

    // Fetch the super admin details by joining with the users table
    // We use LIMIT 1 assuming there is only one Super Admin for now
    $stmt = $db->query("
        SELECT 
            u.id,
            u.email, 
            s.fullname AS name, 
            s.pn AS phone 
        FROM users u
        INNER JOIN super_admin s ON u.id = s.id
        LIMIT 1
    ");

    $admin = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$admin) {
        echo json_encode([
            'success' => false, 
            'error' => 'Super admin record not found in database'
        ]);
        exit;
    }

    // Success response
    echo json_encode([
        'success' => true,
        'admin' => [
            'name'     => $admin['name'],
            'email'    => $admin['email'],
            'phone'    => $admin['phone'],
            'role'     => 'Super Administrator',
            'hospital' => 'Central Medical Center', // Placeholder
            'profilePic' => "" 
        ]
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false, 
        'error' => 'Database error: ' . $e->getMessage()
    ]);
}