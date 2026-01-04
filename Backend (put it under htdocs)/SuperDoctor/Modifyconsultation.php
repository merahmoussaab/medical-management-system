<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

session_start();
require_once __DIR__ . '/../config/dbconn.php';

$input = json_decode(file_get_contents("php://input"), true);

try {
    $db = Database::get();

    if (!$input || !isset($input['consultation_id'])) {
        throw new Exception("Invalid input data or missing ID");
    }

    // Logic matches your example but uses consultation columns
    $sql = "UPDATE consultation 
            SET consultation_date = :date, 
                consultation_diagnosis = :diag, 
                consultation_prescription = :presc, 
                consultation_notes = :notes 
            WHERE consultation_id = :id";

    $stmt = $db->prepare($sql);
    
    $stmt->execute([
        ':date'  => $input['consultation_date'],
        ':diag'  => $input['diagnosis'],
        ':presc' => $input['prescription'],
        ':notes' => $input['notes'],
        ':id'    => $input['consultation_id']
    ]);

    echo json_encode(["success" => true, "message" => "Updated successfully"]);

} catch (Exception $e) {
    echo json_encode(["success" => false, "error" => $e->getMessage()]);
}
?>