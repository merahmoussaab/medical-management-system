<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit;

require_once __DIR__ . '/../config/dbconn.php';
$db = Database::get();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        $editId = isset($_GET['id']) ? intval($_GET['id']) : null;
        $assistantData = null;

        if ($editId) {
            $stmt = $db->prepare("
                SELECT u.email, a.fullname as name, a.pn as phone, a.cabinet_id 
                FROM users u 
                JOIN assistant a ON u.id = a.id 
                WHERE u.id = ?
            ");
            $stmt->execute([$editId]);
            $assistantData = $stmt->fetch(PDO::FETCH_ASSOC);

            $stmtD = $db->prepare("SELECT doctor_id FROM assistant_doctor WHERE assistant_id = ?");
            $stmtD->execute([$editId]);
            $assistantData['doctor_ids'] = $stmtD->fetchAll(PDO::FETCH_COLUMN);
        }

        $stmtC = $db->query("
            SELECT c.cabinet_id, c.cabinet_name, 
            (SELECT COUNT(*) FROM assistant a WHERE a.cabinet_id = c.cabinet_id) as assistant_count,
            COALESCE((SELECT max_assistants FROM limits l WHERE l.cabinet_id = c.cabinet_id), 10) as cabinet_limit
            FROM cabinet c
        ");
        $cabinets = $stmtC->fetchAll(PDO::FETCH_ASSOC);

        $stmtD = $db->query("SELECT id, fullname, cabinet_id FROM doctor");
        $doctors = $stmtD->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'success' => true, 
            'cabinets' => $cabinets, 
            'doctors' => $doctors,
            'assistant' => $assistantData 
        ]);
    } catch (Exception $e) {
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }
} 

elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $isUpdate = !empty($data['id']); 
    
    try {
        $db->beginTransaction();
        $email = $data['email'];
        $cabinetId = !empty($data['cabinet_id']) ? $data['cabinet_id'] : null;

        if ($isUpdate) {
            $userId = $data['id'];
            
            if (!empty($data['password'])) {
                $pass = password_hash($data['password'], PASSWORD_DEFAULT);
                $stmt = $db->prepare("UPDATE users SET email = ?, password = ? WHERE id = ?");
                $stmt->execute([$email, $pass, $userId]);
            } else {
                $stmt = $db->prepare("UPDATE users SET email = ? WHERE id = ?");
                $stmt->execute([$email, $userId]);
            }

        
            $stmtA = $db->prepare("UPDATE assistant SET fullname = ?, pn = ?, cabinet_id = ? WHERE id = ?");
            $stmtA->execute([$data['name'], $data['phone'], $cabinetId, $userId]);

            $db->prepare("DELETE FROM assistant_doctor WHERE assistant_id = ?")->execute([$userId]);

        } else {
            $stmtChk = $db->prepare("SELECT id FROM users WHERE email = ?");
            $stmtChk->execute([$email]);
            if ($stmtChk->fetch()) throw new Exception('Email already registered.');

            if ($cabinetId) {
                $stmtLim = $db->prepare("SELECT max_assistants FROM limits WHERE cabinet_id = ?");
                $stmtLim->execute([$cabinetId]);
                $maxAllowed = $stmtLim->fetchColumn() ?: 10;

                $stmtCnt = $db->prepare("SELECT COUNT(*) FROM assistant WHERE cabinet_id = ?");
                $stmtCnt->execute([$cabinetId]);
                if ((int)$stmtCnt->fetchColumn() >= (int)$maxAllowed) throw new Exception("Cabinet limit reached.");
            }

            $stmtU = $db->prepare("INSERT INTO users (email, password, role) VALUES (?, ?, 'assistant')");
            $stmtU->execute([$email, password_hash($data['password'], PASSWORD_DEFAULT)]);
            $userId = $db->lastInsertId();

            $stmtA = $db->prepare("INSERT INTO assistant (id, fullname, pn, cabinet_id) VALUES (?, ?, ?, ?)");
            $stmtA->execute([$userId, $data['name'], $data['phone'], $cabinetId]);
        }

        if (!empty($data['doctor_ids']) && is_array($data['doctor_ids'])) {
            $stmtRel = $db->prepare("INSERT INTO assistant_doctor (assistant_id, doctor_id) VALUES (?, ?)");
            foreach ($data['doctor_ids'] as $docId) {
                $stmtRel->execute([$userId, $docId]);
            }
        }

        $db->commit();
        echo json_encode(['success' => true, 'message' => $isUpdate ? 'Updated' : 'Added']);
    } catch (Exception $e) {
        if ($db->inTransaction()) $db->rollBack();
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }
}