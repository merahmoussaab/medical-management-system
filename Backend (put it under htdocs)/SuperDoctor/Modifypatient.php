<?php
header("Access-Control-Allow-Origin: *");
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

if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['id'])) {
    $id = intval($_GET['id']);
    try {
        $stmt = $connection->prepare("SELECT u.email, p.name, p.last_name, p.pn, p.address, p.dob
                                      FROM users u
                                      JOIN patient p ON u.id = p.id
                                      WHERE u.id = :id");
        $stmt->bindParam(':id', $id);
        $stmt->execute();
        $patient = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($patient) {
            echo json_encode($patient);
        } else {
            echo json_encode(['error' => 'Patient not found.']);
        }
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'DB error: ' . $e->getMessage()]);
    }
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);

    $id = intval($input['id'] ?? 0);
    $first_name = trim($input['name'] ?? '');
    $last_name = trim($input['last_name'] ?? '');
    $email = trim($input['email'] ?? '');
    $contact_number = trim($input['pn'] ?? '');
    $address = trim($input['address'] ?? '');
    $dob = $input['dob'] ?? '';

    if (!$id || !$first_name || !$last_name || !$email || !$contact_number || !$dob) {
        http_response_code(400);
        echo json_encode(['error' => 'Please fill all required fields.']);
        exit;
    }

    try {
        // 1️⃣ Update users table (email only; password can be optional)
        $stmt = $connection->prepare("UPDATE users SET email = :email WHERE id = :id");
        $stmt->bindParam(':email', $email);
        $stmt->bindParam(':id', $id);
        $stmt->execute();

        // 2️⃣ Update patient table
        $stmt = $connection->prepare("UPDATE patient SET name = :name, last_name = :last_name, 
                                     pn = :pn, address = :address, dob = :dob WHERE id = :id");
        $stmt->bindParam(':name', $first_name);
        $stmt->bindParam(':last_name', $last_name);
        $stmt->bindParam(':pn', $contact_number);
        $stmt->bindParam(':address', $address);
        $stmt->bindParam(':dob', $dob);
        $stmt->bindParam(':id', $id);
        $stmt->execute();

        echo json_encode(['success' => 'Patient updated successfully.']);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'DB error: ' . $e->getMessage()]);
    }
    exit;
}

http_response_code(405);
echo json_encode(['error' => 'Method not allowed.']);
