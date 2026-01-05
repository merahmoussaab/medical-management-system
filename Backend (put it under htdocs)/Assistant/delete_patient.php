<?php
require_once '../config/cors.php';
require_once '../config/dbconn.php';

header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"));

if(isset($data->id)) {
    try {
        $conn = Database::get();
        // Deleting from users table should cascade delete from patient table due to foreign key
        $stmt = $conn->prepare("DELETE FROM users WHERE id = :id");
        $stmt->bindParam(':id', $data->id);
        
        if($stmt->execute()) {
            echo json_encode(["status" => "success", "message" => "Patient deleted successfully"]);
        } else {
            echo json_encode(["status" => "error", "message" => "Failed to delete patient"]);
        }
    } catch(Exception $e) {
        echo json_encode(["status" => "error", "message" => "Error: " . $e->getMessage()]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "ID is required"]);
}
?>
