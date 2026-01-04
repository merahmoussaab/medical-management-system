<?php
require_once '../config/cors.php';
require_once '../config/dbconn.php';

header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"));

if(isset($data->id) && isset($data->name) && isset($data->lastName) && isset($data->email)) {
    try {
        $conn = Database::get();
        $conn->beginTransaction();

        // 1. Update users table (email)
        $stmtUser = $conn->prepare("UPDATE users SET email = :email WHERE id = :id");
        $stmtUser->bindParam(':email', $data->email);
        $stmtUser->bindParam(':id', $data->id);
        $stmtUser->execute();

        // 2. Update patient table
        $stmtPatient = $conn->prepare("UPDATE patient SET name = :name, last_name = :last_name, pn = :pn, address = :address, dob = :dob WHERE id = :id");
        $stmtPatient->bindParam(':name', $data->name);
        $stmtPatient->bindParam(':last_name', $data->lastName);
        $stmtPatient->bindParam(':pn', $data->phoneNumber);
        $stmtPatient->bindParam(':address', $data->address);
        $stmtPatient->bindParam(':dob', $data->birthdate);
        $stmtPatient->bindParam(':id', $data->id);
        $stmtPatient->execute();

        $conn->commit();
        echo json_encode(["status" => "success", "message" => "Patient updated successfully"]);

    } catch(Exception $e) {
        if (isset($conn) && $conn->inTransaction()) {
            $conn->rollBack();
        }
        echo json_encode(["status" => "error", "message" => "Failed to update patient: " . $e->getMessage()]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Incomplete data"]);
}
?>
