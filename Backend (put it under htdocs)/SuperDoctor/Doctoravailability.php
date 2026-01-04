<?php
ob_start();
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, GET, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit(0);

require_once __DIR__ . '/../config/dbconn.php';
session_start();
$doctorId = $_SESSION['user_id'] ?? null; 

if (!$doctorId) {
    echo json_encode(["success" => false, "error" => "SESSION_MISSING"]);
    exit;
}

try {
    $db = Database::get();

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $action = $_GET['action'] ?? '';

        // NEW: Fetch Cabinet Work Days based on your DB schema
        if ($action === 'cabinet_days') {
            $stmt = $db->prepare("
                SELECT d.day_name 
                FROM days d
                INNER JOIN cabinet_day cd ON d.day_id = cd.day_id
                INNER JOIN doctor doc ON doc.cabinet_id = cd.cabinet_id
                WHERE doc.id = ?
            ");
            $stmt->execute([$doctorId]);
            $allowedDays = $stmt->fetchAll(PDO::FETCH_COLUMN);
            
            // Normalize to Title Case to match your React 'days' array
            $normalizedDays = array_map(function($day) {
                return ucfirst(strtolower(trim($day)));
            }, $allowedDays);

            echo json_encode(['success' => true, 'allowed_days' => $normalizedDays]);
            exit;
        }

        if ($action === 'list') {
            $stmt = $db->prepare("SELECT DISTINCT week FROM doctor_availability WHERE doctor_id = ? ORDER BY week DESC");
            $stmt->execute([$doctorId]);
            $weeks = $stmt->fetchAll(PDO::FETCH_COLUMN);
            echo json_encode(['success' => true, 'weeks' => $weeks]);
            exit;
        } else {
            $week = $_GET['week'] ?? '';
            $stmt = $db->prepare("SELECT day, from_time, to_time FROM doctor_availability WHERE doctor_id = ? AND week = ?");
            $stmt->execute([$doctorId, $week]);
            $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode(['success' => true, 'data' => $rows]);
            exit;
        }
    }

    // --- SAVE DATA (POST) ---
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $data = json_decode(file_get_contents('php://input'), true);
        $db->beginTransaction();
        
        // Remove existing for this week
        $del = $db->prepare("DELETE FROM doctor_availability WHERE doctor_id = ? AND week = ?");
        $del->execute([$doctorId, $data['week']]);

        $ins = $db->prepare("INSERT INTO doctor_availability (doctor_id, week, day, works, from_time, to_time) VALUES (?, ?, ?, 1, ?, ?)");
        foreach ($data['availability'] as $row) {
            if ($row['works']) {
                $ins->execute([$doctorId, $data['week'], $row['day'], $row['from'], $row['to']]);
            }
        }
        $db->commit();
        echo json_encode(['success' => true]);
        exit;
    }
} catch (Exception $e) {
    if (isset($db) && $db->inTransaction()) $db->rollBack();
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}