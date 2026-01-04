<?php
header("Access-Control-Allow-Origin: http://localhost:5173"); 
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

// Important : Gérer la requête de pré-vérification OPTIONS
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}

require_once '../config/dbconn.php';

try {
    $db = Database::get();

    // Note : Idéalement, récupérez l'ID via une session PHP ou un Token JWT 
    // pour que ce soit vraiment dynamique selon l'utilisateur connecté.
    $patient_id = 1; 

    $query = "SELECT record_id, record_notes, record_file FROM medical_record WHERE patient_id = :patient_id ORDER BY record_id DESC";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':patient_id', $patient_id, PDO::PARAM_INT);
    $stmt->execute();

    $records = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(['success' => true, 'records' => $records]);

} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}
?>