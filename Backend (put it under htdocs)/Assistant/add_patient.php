<?php
// Path: htdocs/medicalapp/Backend/Assistant/add_patient.php

require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/dbconn.php';

header("Content-Type: application/json; charset=UTF-8");

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["status" => "error", "message" => "Invalid JSON input"]);
    exit;
}

try {
    $conn = Database::get(); 
    
    // --- INPUT VALIDATION ---
    $requiredFields = ['name', 'lastName', 'email', 'phoneNumber', 'birthdate', 'password'];
    foreach ($requiredFields as $field) {
        if (empty($data[$field])) {
            throw new Exception("Field '$field' is required.");
        }
    }

    // Email format validation
    if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
        throw new Exception("Invalid email format.");
    }

    // Password length check
    if (strlen($data['password']) < 8) {
        throw new Exception("Password must be at least 8 characters long.");
    }

    // Birthdate validation (must be in the past)
    $dob = new DateTime($data['birthdate']);
    $now = new DateTime();
    if ($dob > $now) {
        throw new Exception("Birthdate cannot be in the future.");
    }

    $conn->beginTransaction();

    // 1. Check if email exists
    $checkEmail = $conn->prepare("SELECT id FROM users WHERE email = ?");
    $checkEmail->execute([$data['email']]);
    if ($checkEmail->fetch()) {
        throw new Exception("This email is already registered.");
    }

    // 2. Insert into 'users'
    $hashedPassword = password_hash($data['password'], PASSWORD_DEFAULT);
    $stmtUser = $conn->prepare("INSERT INTO users (email, password) VALUES (:email, :password)");
    $stmtUser->execute([
        ":email"    => $data['email'],
        ":password" => $hashedPassword
    ]);

    $userId = $conn->lastInsertId();

    // 3. Insert into 'patient'
    $stmtPatient = $conn->prepare(
        "INSERT INTO patient (id, name, last_name, pn, address, dob) 
         VALUES (:id, :name, :last_name, :pn, :address, :dob)"
    );

    $stmtPatient->execute([
        ":id"        => $userId,
        ":name"      => $data['name'],
        ":last_name" => $data['lastName'],
        ":pn"        => $data['phoneNumber'],
        ":address"   => $data['address'] ?? '',
        ":dob"       => $data['birthdate']
    ]);

    $conn->commit();
    echo json_encode(["status" => "success", "message" => "Patient added successfully"]);

} catch (Exception $e) {
    if (isset($conn) && $conn->inTransaction()) {
        $conn->rollBack();
    }
    http_response_code(400); 
    echo json_encode(["status" => "error", "message" => $e->getMessage()]);
}
?>