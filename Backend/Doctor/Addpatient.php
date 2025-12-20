<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../config/dbconn.php';

try {
    $connection = Database::get();
    $connection->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'DB connection failed: ' . $e->getMessage()]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);

    $first_name = trim($input['first_name'] ?? '');
    $last_name = trim($input['last_name'] ?? '');
    $email = trim($input['email'] ?? '');
    $contact_number = trim($input['contact_number'] ?? '');
    $address = trim($input['address'] ?? '');
    $dob = $input['dob'] ?? '';
    $password = trim($input['password'] ?? '');

    if (!$first_name || !$last_name || !$email || !$contact_number || !$dob || !$password) {
        http_response_code(400);
        echo json_encode(['error' => 'Please fill all required fields.']);
        exit;
    }

    try {
       
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

        $stmt = $connection->prepare("INSERT INTO users (email, password) VALUES (:email, :password)");
        $stmt->bindParam(':email', $email);
        $stmt->bindParam(':password', $hashedPassword);
        $stmt->execute();
        $user_id = $connection->lastInsertId();

        $stmt = $connection->prepare(
            "INSERT INTO patient (id, name, last_name, pn, address, dob) 
             VALUES (:id, :name, :last_name, :pn, :address, :dob)"
        );
        $stmt->bindParam(':id', $user_id);
        $stmt->bindParam(':name', $first_name);
        $stmt->bindParam(':last_name', $last_name);
        $stmt->bindParam(':pn', $contact_number);
        $stmt->bindParam(':address', $address);
        $stmt->bindParam(':dob', $dob);
        $stmt->execute();

        echo json_encode(['success' => 'Patient added successfully.', 'patient_id' => $user_id]);

    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'DB error: ' . $e->getMessage()]);
    }
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed.']);
}
