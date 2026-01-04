<?php
// Path: htdocs/medicalapp/Backend/Assistant/add_patient.php

require_once '../config/cors.php';
require_once '../config/dbconn.php';

header("Content-Type: application/json; charset=UTF-8");

// Get and decode the JSON data from React
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["status" => "error", "message" => "Invalid JSON input"]);
    exit;
}

try {
    $conn = Database::get(); 
    
    // Check if $conn is valid
    if (!$conn) {
        throw new Exception("Database connection failed.");
    }

    $conn->beginTransaction();

    // 1. Check if email exists in 'users' table
    $checkEmail = $conn->prepare("SELECT id FROM users WHERE email = ?");
    $checkEmail->execute([$data['email']]);
    if ($checkEmail->fetch()) {
        throw new Exception("This email is already registered.");
    }

    // 2. Insert into 'users' table
    // Default role for patients should be 'patient' if your schema supports it
    $hashedPassword = password_hash($data['password'], PASSWORD_DEFAULT);
    $stmtUser = $conn->prepare("INSERT INTO users (email, password) VALUES (:email, :password)");
    $stmtUser->execute([
        ":email"    => $data['email'],
        ":password" => $hashedPassword
    ]);

    $userId = $conn->lastInsertId();

    // 3. Insert into 'patient' table
    // Note: Ensure React is sending 'lastName', 'phoneNumber', and 'birthdate'
    $stmtPatient = $conn->prepare(
        "INSERT INTO patient (id, name, last_name, pn, address, dob) 
         VALUES (:id, :name, :last_name, :pn, :address, :dob)"
    );

    $stmtPatient->execute([
        ":id"        => $userId,
        ":name"      => $data['name'],
        ":last_name" => $data['lastName'],
        ":pn"        => $data['phoneNumber'], // Matches your SQL 'pn' column
        ":address"   => $data['address'] ?? '',
        ":dob"       => $data['birthdate']    // Ensure format is YYYY-MM-DD
    ]);

    $conn->commit();
    echo json_encode(["status" => "success", "message" => "Patient added successfully"]);

} catch (Exception $e) {
    if (isset($conn) && $conn->inTransaction()) {
        $conn->rollBack();
    }
    
    // Log error for debugging
    file_put_contents("error_log.txt", date("[Y-m-d H:i:s] ") . $e->getMessage() . "\n", FILE_APPEND);

    http_response_code(400); 
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
?>