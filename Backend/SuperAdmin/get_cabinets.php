<?php
// ==========================
// CORS (MUST BE FIRST)
// ==========================
$allowedOrigin = "http://localhost:5173";
header("Access-Control-Allow-Origin: $allowedOrigin");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS"); // Added GET to methods
header("Access-Control-Allow-Headers: Content-Type, Authorization"); // Standard headers
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// ==========================
// DB CONNECTION
// ==========================
try {
    require_once __DIR__ . '/../config/dbconn.php';
    $db = Database::get();

    if (!$db) {
        throw new Exception("Database connection failed.");
    }

    // ==========================
    // METHOD CHECK
    // ==========================
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        http_response_code(405);
        echo json_encode(['success' => false, 'error' => 'Method not allowed']);
        exit();
    }

    // ==========================
    // FETCH CABINETS
    // ==========================
    $stmt = $db->query("
        SELECT 
            cabinet_id,
            cabinet_name,
            cabinet_location,
            cabinet_latitude,
            cabinet_longitude
        FROM cabinet
        ORDER BY cabinet_name ASC
    ");

    $cabinets = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $response = [];
    foreach ($cabinets as $c) {
        $response[] = [
            'id'       => (int) $c['cabinet_id'],
            'name'     => $c['cabinet_name'],
            'location' => $c['cabinet_location'],
            // Cast to float for Map compatibility
            'lat'      => (float) $c['cabinet_latitude'], 
            'lng'      => (float) $c['cabinet_longitude']
        ];
    }

    echo json_encode([
        'success'  => true,
        'cabinets' => $response
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error'   => "Server Error: " . $e->getMessage()
    ]);
}
