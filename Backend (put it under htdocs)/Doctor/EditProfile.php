<?php
// Set headers BEFORE any output
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}

session_start();
require_once __DIR__ . '/../config/dbconn.php';

// Ensure user is logged in
if (!isset($_SESSION['user_id'])) {
    echo json_encode(["success" => false, "error" => "Session expired. Please log in again."]);
    exit;
}

$doctorId = $_SESSION['user_id'];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Read the raw input
    $json = file_get_contents("php://input");
    $data = json_decode($json, true);
    
    // Check if JSON is valid
    if (!$data) {
        echo json_encode(["success" => false, "error" => "Invalid data format received."]);
        exit;
    }

    // Assign variables with fallbacks to avoid "Undefined Index" notices
    $currentEmail = $data['email'] ?? '';
    $currentName = $data['name'] ?? '';
    $phone = $data['phone'] ?? '';
    $currentPass = $data['password'] ?? '';
    $newPass = $data['newPassword'] ?? '';

    try {
        $db = Database::get();
        
        // 1. Verify current password
        $stmt = $db->prepare("SELECT password FROM users WHERE id = ?");
        $stmt->execute([$doctorId]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$user || !password_verify($currentPass, $user['password'])) {
            echo json_encode(["success" => false, "error" => "Incorrect current password."]);
            exit;
        }

        $db->beginTransaction();

        // 2. Update users table (Email and Password)
        if (!empty($newPass)) {
            $hashed = password_hash($newPass, PASSWORD_DEFAULT);
            $u = $db->prepare("UPDATE users SET email = ?, password = ? WHERE id = ?");
            $u->execute([$currentEmail, $hashed, $doctorId]);
        } else {
            $u = $db->prepare("UPDATE users SET email = ? WHERE id = ?");
            $u->execute([$currentEmail, $doctorId]);
        }

        // 3. Update doctor table (Name and Phone)
        $d = $db->prepare("UPDATE doctor SET fullname = ?, pn = ? WHERE id = ?");
        $d->execute([$currentName, $phone, $doctorId]);

        $db->commit();
        echo json_encode(["success" => true, "message" => "Profile updated successfully!"]);

    } catch (Exception $e) {
        if (isset($db) && $db->inTransaction()) {
            $db->rollBack();
        }
        // Return the actual error message for debugging (change to generic in production)
        echo json_encode(["success" => false, "error" => "Database error: " . $e->getMessage()]);
    }
} else {
    echo json_encode(["success" => false, "error" => "Invalid request method."]);
}
?>