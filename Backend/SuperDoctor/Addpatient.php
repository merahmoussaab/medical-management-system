<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../config/dbconn.php';

try {
    $connection = Database::get();
    $connection->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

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

        // Start Transaction
        $connection->beginTransaction();

        // 1. Insert into users table
        $hashedPassword = password_hash($password, PASSWORD_BCRYPT);
        $stmtU = $connection->prepare("INSERT INTO users (email, password) VALUES (?, ?)");
        $stmtU->execute([$email, $hashedPassword]);
        $user_id = $connection->lastInsertId();

        // 2. Insert into patient table
        $stmtP = $connection->prepare(
            "INSERT INTO patient (id, name, last_name, pn, address, dob) 
             VALUES (?, ?, ?, ?, ?, ?)"
        );
        $stmtP->execute([$user_id, $first_name, $last_name, $contact_number, $address, $dob]);

        $connection->commit();
        echo json_encode(['success' => 'Patient added successfully.', 'patient_id' => $user_id]);

    } else {
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed.']);
    }
} catch (Exception $e) {
    if (isset($connection) && $connection->inTransaction()) {
        $connection->rollBack();
    }
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
