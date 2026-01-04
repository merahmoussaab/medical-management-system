<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit;

session_start();
require_once __DIR__ . '/../config/dbconn.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(["success" => false, "error" => "Session expired."]);
    exit;
}

$doctorId = $_SESSION['user_id'];
$db = Database::get();

// --- 1. GET DATA (FETCH) ---
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        // Removed 'hospital' from the SELECT list
        $stmt = $db->prepare("
            SELECT u.email, d.fullname as name, d.pn as phone 
            FROM users u 
            JOIN doctor d ON u.id = d.id 
            WHERE u.id = ?
        ");
        $stmt->execute([$doctorId]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($user) {
            echo json_encode(["success" => true, "superdoctor" => $user]);
        } else {
            echo json_encode(["success" => false, "error" => "User not found."]);
        }
    } catch (Exception $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
    exit;
}

// --- 2. POST DATA (UPDATE) ---
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    
    $currentEmail = $data['email'] ?? '';
    $currentName = $data['name'] ?? '';
    $phone = $data['phone'] ?? '';
    $currentPass = $data['password'] ?? '';
    $newPass = $data['newPassword'] ?? '';

    try {
        $stmt = $db->prepare("SELECT password FROM users WHERE id = ?");
        $stmt->execute([$doctorId]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$user || !password_verify($currentPass, $user['password'])) {
            echo json_encode(["success" => false, "error" => "Incorrect current password."]);
            exit;
        }

        $db->beginTransaction();

        if (!empty($newPass)) {
            $hashed = password_hash($newPass, PASSWORD_DEFAULT);
            $u = $db->prepare("UPDATE users SET email = ?, password = ? WHERE id = ?");
            $u->execute([$currentEmail, $hashed, $doctorId]);
        } else {
            $u = $db->prepare("UPDATE users SET email = ? WHERE id = ?");
            $u->execute([$currentEmail, $doctorId]);
        }

        // Removed 'hospital' from the UPDATE statement
        $d = $db->prepare("UPDATE doctor SET fullname = ?, pn = ? WHERE id = ?");
        $d->execute([$currentName, $phone, $doctorId]);

        $db->commit();
        echo json_encode(["success" => true, "message" => "Profile updated!"]);
    } catch (Exception $e) {
        if ($db->inTransaction()) $db->rollBack();
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
}
?>