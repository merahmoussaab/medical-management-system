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
$data = json_decode(file_get_contents("php://input"), true);

try {
    $db = Database::get();
    // Insertion dans la table 'rating' existante
    $sql = "INSERT INTO rating (
        rating_experience, rating_punctuality, rating_competence, 
        rating_communication, rating_professionalism, rating_hygiene, 
        rating_overall, rating_comment, patient_id, doctor_id, consultation_id
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
    
    $stmt = $db->prepare($sql);
    $stmt->execute([
        $data['experience'], $data['punctuality'], $data['competence'],
        $data['communication'], $data['professionalism'], $data['hygiene'],
        $data['overall'], $data['comment'], 
        $data['patient_id'], $data['doctor_id'], $data['consultation_id']
    ]);

    echo json_encode(['success' => true]);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}