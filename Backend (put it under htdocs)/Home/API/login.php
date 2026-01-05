<?php
ob_start();

session_set_cookie_params([
    'lifetime' => 86400,
    'path' => '/',
    'domain' => 'localhost',
    'secure' => false, 
    'httponly' => true,
    'samesite' => 'Lax' 
]);

session_start(); 

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit();
}

require_once __DIR__ . '/../../config/dbconn.php';

$data = json_decode(file_get_contents("php://input"), true);
$email = trim($data['email'] ?? '');
$password = $data['password'] ?? '';

if (!$email || !$password) {
    echo json_encode(['success' => false, 'message' => 'Required fields missing.']);
    exit();
}

try {
    $conn = Database::get();
    $stmt = $conn->prepare("SELECT id, password FROM users WHERE email = ? LIMIT 1");
    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user && password_verify($password, $user['password'])) {
        session_regenerate_id(true);
        $userId = $user['id'];
        $_SESSION['user_id'] = $userId;

        $role = 'user'; 

        // 1. Check Super Admin
        $checkAdmin = $conn->prepare("SELECT id FROM super_admin WHERE id = ?");
        $checkAdmin->execute([$userId]);
        if ($checkAdmin->fetch()) {
            $role = 'admin';
        } else {
            // 2. NEW: Check Super Doctor specifically
            $checkSuperDoc = $conn->prepare("SELECT id FROM super_doctor WHERE id = ?");
            $checkSuperDoc->execute([$userId]);
            if ($checkSuperDoc->fetch()) {
                $role = 'super_doctor';
            } else {
                // 3. Check regular Doctor
                $checkDoc = $conn->prepare("SELECT id FROM doctor WHERE id = ?");
                $checkDoc->execute([$userId]);
                if ($checkDoc->fetch()) {
                    $role = 'doctor';
                } else {
                    // 4. Check Assistant
                    $checkAsst = $conn->prepare("SELECT id FROM assistant WHERE id = ?");
                    $checkAsst->execute([$userId]);
                    if ($checkAsst->fetch()) {
                        $role = 'assistant';
                    } else {
                        // 5. Check Patient
                        $checkPat = $conn->prepare("SELECT id FROM patient WHERE id = ?");
                        $checkPat->execute([$userId]);
                        if ($checkPat->fetch()) {
                            $role = 'patient';
                        }
                    }
                }
            }
        }

        session_write_close(); 

        echo json_encode([
            'success' => true,
            'role' => $role, // This will now correctly return 'super_doctor'
            'message' => 'Login successful.'
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Invalid credentials.']);
    }
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => 'Server error.']);
}

ob_end_flush();