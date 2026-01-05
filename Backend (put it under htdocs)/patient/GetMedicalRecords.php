<?php   
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Credentials: true");
    

// Important : Gérer la requête de pré-vérification OPTIONS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once '../config/dbconn.php';

try {
    $db = Database::get();

    // Note : Idéalement, récupérez l'ID via une session PHP ou un Token JWT 
    // pour que ce soit vraiment dynamique selon l'utilisateur connecté.
    // Récupération de l'ID via GET (ou session si disponible)
    $patient_id = $_GET['patient_id'] ?? 1; 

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