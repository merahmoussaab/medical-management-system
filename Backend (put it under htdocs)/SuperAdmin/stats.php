<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/dbconn.php';

header("Content-Type: application/json");

$db = Database::get();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        if (isset($_GET['cabinet_id'])) {
            // Fetch limits for a specific cabinet
            $stmt = $db->prepare("SELECT max_doctors, max_assistants FROM limits WHERE cabinet_id = ?");
            $stmt->execute([(int)$_GET['cabinet_id']]);
            $row = $stmt->fetch(PDO::FETCH_ASSOC);

            // If no record exists, return default values
            $limits = $row ? [
                'doctor' => (int)$row['max_doctors'],
                'assistant' => (int)$row['max_assistants']
            ] : ['doctor' => 10, 'assistant' => 10];

            echo json_encode(['success' => true, 'limits' => $limits]);
        } else {
            // Fetch list of all cabinets for the dropdown
            $stmt = $db->query("SELECT cabinet_id, cabinet_name FROM cabinet");
            $cabinets = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode(['success' => true, 'cabinets' => $cabinets]);
        }
    } catch (Exception $e) {
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (!$data || !isset($data['cabinet_id'])) {
        echo json_encode(['success' => false, 'error' => 'Missing cabinet_id']);
        exit;
    }

    try {
        $cabinet_id = (int)$data['cabinet_id'];
        $doctors = (int)$data['doctor'];
        $assistants = (int)$data['assistant'];

        // ON DUPLICATE KEY UPDATE handles both insertion and updates
        $stmt = $db->prepare("
            INSERT INTO limits (cabinet_id, max_doctors, max_assistants)
            VALUES (?, ?, ?)
            ON DUPLICATE KEY UPDATE 
            max_doctors = VALUES(max_doctors), 
            max_assistants = VALUES(max_assistants)
        ");
        
        $stmt->execute([$cabinet_id, $doctors, $assistants]);
        echo json_encode(['success' => true]);
    } catch (Exception $e) {
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }
    exit;
}