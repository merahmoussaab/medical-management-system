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

$data = json_decode(file_get_contents("php://input"), true);

$patient_id = $data['patient_id'] ?? null;
$doctor_id = $data['doctor_id'] ?? null;
$rating = $data['rating'] ?? null;
$review = $data['review'] ?? '';

if (!$patient_id || !$doctor_id || $rating === null) {
    echo json_encode(['success' => false, 'error' => 'Missing required fields']);
    exit;
}

try {
    $db = Database::get();

    
    $stmt = $db->prepare("INSERT INTO ratings (patient_id, doctor_id, rating, review, created_at) VALUES (?, ?, ?, ?, NOW())");
    $stmt->execute([$patient_id, $doctor_id, $rating, $review]);

    echo json_encode(['success' => true, 'message' => 'Rating submitted successfully']);

} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => 'Database error: ' . $e->getMessage()]);
}
?>
