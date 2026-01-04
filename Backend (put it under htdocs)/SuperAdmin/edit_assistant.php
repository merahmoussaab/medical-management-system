<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/dbconn.php';

header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$db = Database::get();
$id = isset($_GET['id']) ? (int)$_GET['id'] : null;

if (!$id) {
    echo json_encode(['success' => false, 'error' => 'Missing ID']);
    exit;
}

// --- GET: DATA FETCHING ---
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        // 1. Assistant & User basic info
        $stmt = $db->prepare("
            SELECT a.fullname, a.pn, u.email, a.cabinet_id 
            FROM assistant a 
            JOIN users u ON a.id = u.id 
            WHERE a.id = ?
        ");
        $stmt->execute([$id]);
        $assistant = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$assistant) throw new Exception("Assistant not found");

        // 2. Currently assigned doctor IDs
        $stmtAd = $db->prepare("SELECT doctor_id FROM assistant_doctor WHERE assistant_id = ?");
        $stmtAd->execute([$id]);
        $assignedDocs = $stmtAd->fetchAll(PDO::FETCH_COLUMN);

        // 3. Cabinets with current occupancy
        $cabinets = $db->query("
            SELECT c.cabinet_id, c.cabinet_name,
            (SELECT COUNT(*) FROM assistant a WHERE a.cabinet_id = c.cabinet_id) as assistant_count
            FROM cabinet c
        ")->fetchAll(PDO::FETCH_ASSOC);

        // 4. All doctors for filtering
        $doctors = $db->query("
            SELECT d.id, d.fullname, d.cabinet_id, 
            CASE WHEN s.id IS NOT NULL THEN 'SuperDoctor' ELSE 'Doctor' END as role
            FROM doctor d
            LEFT JOIN super_doctor s ON d.id = s.id
        ")->fetchAll(PDO::FETCH_ASSOC);

        // 5. Global limit (Fetching first available limit row or default to 10)
        $limit = $db->query("SELECT max_assistants FROM limits LIMIT 1")->fetchColumn() ?: 10;

        echo json_encode([
            'success' => true,
            'assistant' => [
                'name' => $assistant['fullname'],
                'phone' => $assistant['pn'],
                'email' => $assistant['email'],
                'cabinet_id' => $assistant['cabinet_id'],
                'doctor_ids' => $assignedDocs ? array_map('intval', $assignedDocs) : []
            ],
            'cabinets' => $cabinets,
            'doctors' => $doctors,
            'limit' => (int)$limit
        ]);

    } catch (Exception $e) {
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }
}

// --- POST: UPDATING ---
elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    try {
        $db->beginTransaction();

        // Check if cabinet changed and if new cabinet is full
        $stmtOld = $db->prepare("SELECT cabinet_id FROM assistant WHERE id = ?");
        $stmtOld->execute([$id]);
        $oldCab = $stmtOld->fetchColumn();
        $newCab = $data['cabinet_id'];

        if ($newCab != $oldCab) {
            $limit = $db->query("SELECT max_assistants FROM limits LIMIT 1")->fetchColumn() ?: 10;
            $stmtCount = $db->prepare("SELECT COUNT(*) FROM assistant WHERE cabinet_id = ?");
            $stmtCount->execute([$newCab]);
            if ($stmtCount->fetchColumn() >= $limit) {
                throw new Exception("New cabinet is at maximum capacity.");
            }
        }

        // Update Users table
        $stmtU = $db->prepare("UPDATE users SET email = ? WHERE id = ?");
        $stmtU->execute([$data['email'], $id]);

        // Update Assistant table
        $stmtA = $db->prepare("UPDATE assistant SET fullname = ?, pn = ?, cabinet_id = ? WHERE id = ?");
        $stmtA->execute([$data['name'], $data['phone'], $newCab, $id]);

        // Update Many-to-Many Doctors
        $db->prepare("DELETE FROM assistant_doctor WHERE assistant_id = ?")->execute([$id]);
        if (!empty($data['doctor_ids'])) {
            $stmtRel = $db->prepare("INSERT INTO assistant_doctor (assistant_id, doctor_id) VALUES (?, ?)");
            foreach ($data['doctor_ids'] as $docId) {
                $stmtRel->execute([$id, $docId]);
            }
        }

        $db->commit();
        echo json_encode(['success' => true]);

    } catch (Exception $e) {
        if ($db->inTransaction()) $db->rollBack();
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }
}