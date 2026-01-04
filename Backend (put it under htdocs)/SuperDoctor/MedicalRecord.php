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

try {
    $db = Database::get();


    $notes = $_POST['notes'] ?? null;
    $patient_id = $_POST['patient_id'] ?? null;
    $file = $_FILES['file'] ?? null;

    if (!$file || !$notes || !$patient_id) {
        throw new Exception("Please provide a file, notes, and patient ID.");
    }


    $uploadDir = __DIR__ . '/../../uploads/records/';
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $fileName = time() . '_' . basename($file['name']);
    $targetFilePath = $uploadDir . $fileName;

    if (move_uploaded_file($file['tmp_name'], $targetFilePath)) {
        
        $sql = "INSERT INTO medical_record (record_notes, record_file, patient_id) 
                VALUES (:notes, :file, :pid)";
        
        $stmt = $db->prepare($sql);
        $stmt->execute([
            ':notes' => $notes,
            ':file'  => $fileName,
            ':pid'   => $patient_id
        ]);

        echo json_encode(["success" => true, "message" => "Record uploaded successfully"]);
    } else {
        throw new Exception("Failed to save the file on the server.");
    }

} catch (Exception $e) {
    echo json_encode(["success" => false, "error" => $e->getMessage()]);
}
?>