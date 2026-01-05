<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit(0);

require_once __DIR__ . '/../../config/dbconn.php';

$data = json_decode(file_get_contents("php://input"), true);

// Extract data from React
$first_name = trim($data['first_name'] ?? '');
$last_name = trim($data['last_name'] ?? '');
$email = trim($data['email'] ?? '');
$phone = trim($data['contact_number'] ?? '');
$address = trim($data['address'] ?? '');
$dob = $data['dob'] ?? '';
$password = $data['password'] ?? '';

if (!$email || !$password) {
    echo json_encode(['success' => false, 'error' => 'All required fields must be filled.']);
    exit();
}

try {
    $conn = Database::get();
    $conn->beginTransaction();

    // 1. Check if email already exists
    $stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    if ($stmt->fetch()) {
        echo json_encode(['success' => false, 'error' => 'Email already registered.']);
        exit();
    }

    // 2. HASH the password (BCRYPT is compatible with password_verify)
    $hashedPassword = password_hash($password, PASSWORD_BCRYPT);

    // 3. Insert into parent 'users' table
    $stmt = $conn->prepare("INSERT INTO users (email, password) VALUES (?, ?)");
    $stmt->execute([$email, $hashedPassword]);
    $userId = $conn->lastInsertId();

    // 4. Insert into child 'patient' table (Default for public signup)
    $stmt = $conn->prepare("INSERT INTO patient (id, name, last_name, pn, address, dob) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->execute([$userId, $first_name, $last_name, $phone, $address, $dob]);

    $conn->commit();
    echo json_encode(['success' => true]);

} catch (Exception $e) {
    if (isset($conn)) $conn->rollBack();
    echo json_encode(['success' => false, 'error' => 'Server error: ' . $e->getMessage()]);
}