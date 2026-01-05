<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/dbconn.php';

header("Content-Type: application/json");

try {
    $conn = Database::get();
    
    // 1. Check for single patient request
    if (isset($_GET['id']) && !empty($_GET['id'])) {
        $id = $_GET['id'];
        $sql = "SELECT p.id, p.name, p.last_name, u.email, p.pn, p.address, p.dob 
                FROM patient p
                INNER JOIN users u ON p.id = u.id
                WHERE p.id = :id";
        $stmt = $conn->prepare($sql);
        $stmt->bindParam(':id', $id, PDO::PARAM_INT);
        $stmt->execute();
        $patient = $stmt->fetch(PDO::FETCH_ASSOC);
        echo json_encode($patient ? $patient : ["error" => "Patient not found"]);
    } 
    // 2. Fetch all patients for the list
    else {
        $sql = "SELECT p.id, p.name, p.last_name, u.email, p.pn, p.address, p.dob 
                FROM patient p
                INNER JOIN users u ON p.id = u.id
                ORDER BY p.id DESC";
        $stmt = $conn->prepare($sql);
        $stmt->execute();
        $patients = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        echo json_encode($patients ? $patients : []);
    }

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "Database Error: " . $e->getMessage()
    ]);
}
?>